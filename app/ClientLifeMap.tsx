"use client";

import { useState, useRef, useEffect } from "react";
import { StructuredData } from "../utils/defaultStructuredData";
import { createClient } from "../utils/supabase/client";
import html2canvas from "html2canvas";

interface HistoryRecord {
  id: string;
  year: string;
  month: string;
  image_url: string;
  created_at: string;
}

export default function ClientLifeMap({ siteData, isOwner = false, username = "" }: { siteData: StructuredData, isOwner?: boolean, username?: string }) {
  const [localSiteData, setLocalSiteData] = useState<StructuredData>(siteData);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [historyItems, setHistoryItems] = useState<HistoryRecord[]>([]);
  const [expandedYears, setExpandedYears] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setLocalSiteData(siteData);
  }, [siteData]);

  const supabase = createClient();

  const toggleItemCompletion = async (catIndex: number, itemIndex: number) => {
    if (!isOwner || !username) return;

    // 1. 상태 즉시 업데이트 (UI 반응성)
    const newData = { ...localSiteData };
    const category = newData.categories[catIndex];
    if (!category.completedItemIndexes) {
      category.completedItemIndexes = [];
    }

    const currentCompleted = category.completedItemIndexes;
    if (currentCompleted.includes(itemIndex)) {
      category.completedItemIndexes = currentCompleted.filter(idx => idx !== itemIndex);
    } else {
      category.completedItemIndexes = [...currentCompleted, itemIndex];
    }
    setLocalSiteData(newData);

    // 2. DB 업데이트 (변경된 전체 JSON 덮어쓰기)
    const { error } = await supabase
      .from('structured_content')
      .update({ data: newData })
      .eq('username', username);

    if (error) {
      console.error("체크 상태 저장 실패:", error);
    }
  };
  
  const captureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isSidebarOpen && isOwner && username) {
      loadHistory();
    }
  }, [isSidebarOpen, isOwner, username]);

  const loadHistory = async () => {
    const { data, error } = await supabase
      .from("life_map_history")
      .select("*")
      .eq("target_username", username)
      .order("year", { ascending: false })
      .order("month", { ascending: false });
      
    if (data && !error) {
      setHistoryItems(data as HistoryRecord[]);
    }
  };

  const toggleYear = (year: string) => {
    if (expandedYears.includes(year)) {
      setExpandedYears(expandedYears.filter(y => y !== year));
    } else {
      setExpandedYears([...expandedYears, year]);
    }
  };

  const handleExport = async () => {
    if (!captureRef.current || !isOwner || !username) return;
    setIsExporting(true);
    
    try {
      // DOM 업데이트 및 렌더링 대기를 위해 약간 지연 (새롭게 추가되는 요소를 렌더링)
      await new Promise(resolve => setTimeout(resolve, 300));

      // 캡처
      const canvas = await html2canvas(captureRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });
      
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error("캡처 실패");
      
      const now = new Date();
      const year = now.getFullYear().toString();
      const month = (now.getMonth() + 1).toString().padStart(2, '0');
      const fileName = `${username}_${year}_${month}_${Date.now()}.png`;

      // 스토리지 업로드
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('life_map_exports')
        .upload(fileName, blob, {
          contentType: 'image/png',
          upsert: false // 파일 덮어쓰기 대신 항상 새 파일로 (url 캐시 문제 방지)
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('life_map_exports')
        .getPublicUrl(fileName);

      const imageUrl = publicUrlData.publicUrl;

      // DB 저장 (Upsert - target_username, year, month 기준으로 덮어쓰기)
      // 제약조건 unique(target_username, year, month) 설정 필요
      const { error: dbError } = await supabase
        .from('life_map_history')
        .upsert({
          target_username: username,
          year,
          month,
          image_url: imageUrl,
          created_at: new Date().toISOString()
        }, {
          onConflict: 'target_username, year, month'
        });

      if (dbError) throw dbError;
      
      alert(`✅ 성공적으로 내보냈습니다! (저장된 달 : ${year}년 ${month}월)`);
      if (isSidebarOpen) loadHistory();
      
    } catch (err: any) {
      console.error(err);
      alert("내보내기 중 오류가 발생했습니다: " + err.message);
    } finally {
      setIsExporting(false);
    }
  };

  // 이력 데이터 연도별 그룹핑
  const groupedHistory = historyItems.reduce((acc, item) => {
    if (!acc[item.year]) acc[item.year] = [];
    acc[item.year].push(item);
    return acc;
  }, {} as Record<string, HistoryRecord[]>);

  return (
    <div style={{ position: "relative", minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "'Noto Sans KR', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700;900&display=swap" rel="stylesheet" />
      
      {/* 캡처 대상 영역 */}
      <div ref={captureRef} style={{ maxWidth: "540px", margin: "0 auto", padding: "24px 16px", minHeight: "100vh", background: "linear-gradient(135deg, rgb(253, 246, 240) 0%, rgb(240, 244, 248) 100%)", boxShadow: "0 0 30px rgba(0,0,0,0.05)" }}>
        {/* 헤더 섹션 */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div style={{ display: "inline-block", background: "white", borderRadius: "20px", padding: "6px 16px", fontSize: "12px", color: "rgb(180, 142, 173)", fontWeight: 700, letterSpacing: "1px", marginBottom: "8px", boxShadow: "rgba(180, 142, 173, 0.2) 0px 2px 8px" }}>
            🔑 MY LIFE MAP
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 900, color: "rgb(45, 45, 45)", margin: "0px 0px 4px", letterSpacing: "-0.5px" }}>{localSiteData.headerTitle}</h1>
          <p style={{ fontSize: "13px", color: "rgb(136, 136, 136)", margin: "0px" }}>{localSiteData.headerSubtitle}</p>
        </div>

        {/* SVG 차트 섹션 */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <svg width="320" height="320" viewBox="0 0 320 320">
            <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(0)}>
              <path d="M 30 159.99999999999997 A 130 130 0 0 1 119.82779073125684 36.36265288163003 L 139.91389536562843 98.18132644081501 A 65 65 0 0 0 95 160 Z" fill="#FDE8DF" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
              <text x="81.12084304844264" y="102.69093790148386" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#F4845F" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[0]?.icon}</text>
              <text x="81.12084304844264" y="116.69093790148386" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#F4845F" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[0]?.name}</text>
            </g>
            <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(1)}>
              <path d="M 119.82779073125684 36.36265288163003 A 130 130 0 0 1 265.1722092687432 83.5879172019785 L 212.5861046343716 121.79395860098924 A 65 65 0 0 0 139.91389536562843 98.18132644081501 Z" fill="#FEF3E8" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
              <text x="190.12915695155738" y="67.27198966122253" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#F7C59F" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[1]?.icon}</text>
              <text x="190.12915695155738" y="81.27198966122253" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#F7C59F" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[1]?.name}</text>
            </g>
            <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(2)}>
              <path d="M 265.1722092687432 83.5879172019785 A 130 130 0 0 1 265.1722092687432 236.41208279802152 L 212.5861046343716 198.20604139901076 A 65 65 0 0 0 212.5861046343716 121.79395860098924 Z" fill="#E4F4F5" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
              <text x="257.5" y="160" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#A8DADC" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[2]?.icon}</text>
              <text x="257.5" y="174" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#A8DADC" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[2]?.name}</text>
            </g>
            <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(3)}>
              <path d="M 265.1722092687432 236.41208279802152 A 130 130 0 0 1 119.82779073125684 283.63734711837 L 139.91389536562843 221.818673559185 A 65 65 0 0 0 212.5861046343716 198.20604139901076 Z" fill="#DFF0F6" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
              <text x="190.12915695155738" y="252.72801033877747" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#6A9AB0" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[3]?.icon}</text>
              <text x="190.12915695155738" y="266.7280103387775" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#6A9AB0" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[3]?.name}</text>
            </g>
            <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(4)}>
              <path d="M 119.82779073125684 283.63734711837 A 130 130 0 0 1 30 160.00000000000003 L 95 160 A 65 65 0 0 0 139.91389536562843 221.818673559185 Z" fill="#EFE3EC" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
              <text x="81.12084304844264" y="217.30906209851614" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#B48EAD" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[4]?.icon}</text>
              <text x="81.12084304844264" y="231.30906209851614" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#B48EAD" style={{ pointerEvents: "none", transition: "0.3s" }}>{localSiteData.categories[4]?.name}</text>
            </g>
            <circle cx="160" cy="160" r="61" fill="white"></circle>
            <text x="160" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2d2d2d">나를 키우는</text>
            <text x="160" y="162" textAnchor="middle" fontSize="13" fontWeight="900" fill="#2d2d2d">건강한</text>
            <text x="160" y="178" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B48EAD">2026년</text>
            <text x="160" y="194" textAnchor="middle" fontSize="9" fill="#aaa">키워드로 키우자 🔑</text>
          </svg>
        </div>
        <p style={{ textAlign: "center", fontSize: "12px", color: "rgb(170, 170, 170)", marginBottom: "16px" }}>섹션을 탭하면 키워드를 볼 수 있어요 👆</p>
        
        {/* 캘린더 컨텐츠 섹션 */}
        <div style={{ background: "white", borderRadius: "20px", padding: "20px", boxShadow: "rgba(0, 0, 0, 0.06) 0px 4px 20px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 800, color: "rgb(45, 45, 45)", margin: "0px 0px 4px" }}>{localSiteData.calendarTitle}</h3>
          <p style={{ fontSize: "11px", color: "rgb(170, 170, 170)", margin: "0px 0px 14px" }}>{localSiteData.calendarSubtitle}</p>
          
          {localSiteData.categories.map((category, catIdx) => (
            <div key={category.id} style={{ marginBottom: "14px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: category.color, marginBottom: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: category.color }}></div>
                {category.icon} {category.name}
              </div>
              {category.items.map((item, idx) => {
                const isCompleted = category.completedItemIndexes?.includes(idx);
                return (
                  <div key={idx} 
                      onClick={() => isOwner && toggleItemCompletion(catIdx, idx)}
                      style={{ 
                        fontSize: "12px", 
                        color: isCompleted ? "#9ca3af" : "rgb(85, 85, 85)", 
                        padding: "6px 10px", 
                        borderLeft: isCompleted ? `2px solid #e5e7eb` : `2px solid ${category.bgColor}`,
                        marginBottom: "4px", 
                        lineHeight: "1.5",
                        cursor: isOwner ? "pointer" : "default",
                        textDecoration: isCompleted ? "line-through" : "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        backgroundColor: isCompleted ? "#f9fafb" : "transparent",
                        borderRadius: "0 6px 6px 0",
                        transition: "all 0.2s"
                      }}
                  >
                    {isOwner && (
                       <input 
                         type="checkbox" 
                         checked={!!isCompleted} 
                         readOnly 
                         style={{ cursor: "pointer", margin: 0 }} 
                       />
                    )}
                    {!isOwner && isCompleted && <span style={{ fontSize: "10px" }}>✅</span>}
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          ))}
          
          <div style={{ marginTop: "16px", padding: "12px", background: "rgb(248, 244, 251)", borderRadius: "12px", fontSize: "12px", color: "rgb(180, 142, 173)", fontWeight: 600, textAlign: "center" }}>
            {localSiteData.footerMessage}
          </div>
        </div>

        {/* 내보내기 시에만 노출되는 전체 상세 리포트 영역 */}
        {isExporting && (
          <div style={{ marginTop: "24px" }}>
            <div style={{ textAlign: "center", marginBottom: "16px" }}>
              <div style={{ display: "inline-block", background: "white", borderRadius: "12px", padding: "6px 16px", fontSize: "14px", color: "rgb(45, 45, 45)", fontWeight: 800, boxShadow: "rgba(0, 0, 0, 0.05) 0px 2px 8px" }}>
                ✨ 테마별 상세 키워드 맵
              </div>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {localSiteData.categories.map((category, idx) => (
                <div key={idx} style={{ background: "white", borderRadius: "16px", padding: "20px", boxShadow: "rgba(0, 0, 0, 0.06) 0px 4px 16px" }}>
                  <div style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px", color: "rgb(45, 45, 45)" }}>
                    <span style={{ fontSize: "18px" }}>{category.icon}</span> {category.name}
                  </div>
                  
                  <div style={{ background: category.bgColor, padding: "12px", borderRadius: "12px" }}>
                    <div style={{ fontSize: "12px", color: category.color, fontWeight: 800, marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                      🔑 테마 키워드
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {(category.keywords || ["기본 키워드"]).map((kw, i) => (
                        <span key={i} style={{ padding: "4px 10px", backgroundColor: "white", color: category.color, borderRadius: "12px", fontSize: "12px", fontWeight: "bold", boxShadow: "rgba(0, 0, 0, 0.05) 0px 2px 4px" }}>
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 주인용 액션버튼 (햄버거 / 내보내기) UI (캡처에 포함되지 않도록 바깥쪽에 위치하지만 position absolute로 오버레이화) */}
      {isOwner && (
        <>
          {/* 좌측 햄버거 메뉴 버튼 */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            style={{ position: "absolute", top: "20px", left: "16px", background: "rgba(0,0,0,0.8)", color: "white", border: "none", width: "40px", height: "40px", borderRadius: "8px", cursor: "pointer", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "5px", zIndex: 100 }}
          >
            <div style={{ width: "20px", height: "2px", backgroundColor: "white" }}></div>
            <div style={{ width: "20px", height: "2px", backgroundColor: "white" }}></div>
            <div style={{ width: "20px", height: "2px", backgroundColor: "white" }}></div>
          </button>
        </>
      )}

      {/* 사이드바 오버레이 */}
      {isSidebarOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.4)", zIndex: 1000, display: "flex" }}>
          <div style={{ width: "280px", height: "100%", backgroundColor: "white", padding: "24px 20px", display: "flex", flexDirection: "column", boxShadow: "5px 0 15px rgba(0,0,0,0.1)" }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: "bold", margin: 0, color: "#374151" }}>관리 메뉴</h2>
              <button onClick={() => setIsSidebarOpen(false)} style={{ background: "none", border: "none", fontSize: "24px", cursor: "pointer", fontWeight: "bold" }}>✕</button>
            </div>

            {/* 사이드바 컨텐츠 상단: 추가 액션 버튼 (모바일 겹침 방지용) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              <button 
                onClick={() => window.location.href = '/admin'}
                style={{ width: "100%", background: "white", color: "#4b5563", border: "1px solid #e5e7eb", padding: "12px", borderRadius: "8px", fontSize: "14px", fontWeight: "bold", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", gap: "6px" }}
              >
                ⚙️ 관리자 페이지
              </button>

              <button 
                onClick={() => {
                  setIsSidebarOpen(false); // 사이드바가 닫힌 뒤에 캡처되도록
                  handleExport();
                }}
                disabled={isExporting}
                style={{ width: "100%", background: isExporting ? "#ccc" : "#4f46e5", color: "white", border: "none", padding: "12px", borderRadius: "8px", fontSize: "14px", fontWeight: "bold", cursor: isExporting ? "not-allowed" : "pointer", display: "flex", justifyContent: "center", alignItems: "center", gap: "6px" }}
              >
                {isExporting ? "내보내는 중..." : "🚀 기록 내보내기"}
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto" }}>
              <h3 style={{ fontSize: "15px", fontWeight: "bold", color: "#6b7280", marginBottom: "16px", marginTop: "10px" }}>내보낸 기록</h3>
              {historyItems.length === 0 ? (
                <div style={{ color: "#6b7280", fontSize: "14px", textAlign: "center", marginTop: "40px" }}>
                  기록이 아직 없습니다.
                </div>
              ) : (
                Object.keys(groupedHistory).sort((a,b) => Number(b) - Number(a)).map(year => (
                  <div key={year} style={{ marginBottom: "16px" }}>
                    <button 
                      onClick={() => toggleYear(year)}
                      style={{ width: "100%", display: "flex", justifyContent: "space-between", padding: "12px 16px", background: "#f3f4f6", border: "none", borderRadius: "8px", fontWeight: "bold", fontSize: "15px", cursor: "pointer", color: "#374151" }}
                    >
                      {year}년
                      <span>{expandedYears.includes(year) ? "▲" : "▼"}</span>
                    </button>
                    
                    {expandedYears.includes(year) && (
                      <div style={{ padding: "8px 0 0 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {groupedHistory[year].map(record => (
                          <div 
                            key={record.id} 
                            onClick={() => setSelectedImage(record.image_url)}
                            style={{ 
                              padding: "10px", 
                              borderRadius: "6px", 
                              backgroundColor: selectedImage === record.image_url ? "#e0e7ff" : "transparent",
                              cursor: "pointer", 
                              fontSize: "14px", 
                              color: "#4b5563",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <span style={{ fontSize: "16px" }}>🖼️</span>
                            {record.month}월 결과
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

          </div>
          
          <div style={{ flex: 1 }} onClick={() => setIsSidebarOpen(false)}></div>
        </div>
      )}

      {/* 이미지 뷰어 모달 */}
      {selectedImage && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.8)", zIndex: 1100, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }} onClick={() => setSelectedImage(null)}>
          <div style={{ position: "relative", maxWidth: "90%", maxHeight: "90%" }}>
            <button onClick={() => setSelectedImage(null)} style={{ position: "absolute", top: "-40px", right: "0", background: "none", border: "none", color: "white", fontSize: "30px", cursor: "pointer" }}>✕</button>
            <img src={selectedImage} alt="기록 이미지" style={{ maxWidth: "100%", maxHeight: "85vh", borderRadius: "10px" }} onClick={e => e.stopPropagation()} />
          </div>
        </div>
      )}

      {/* 액티브 레이어 (팝업) */}
      {activeCategory !== null && (
        <div 
          onClick={() => setActiveCategory(null)} 
          style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }}
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            style={{ backgroundColor: "white", padding: "24px", borderRadius: "20px", width: "100%", maxWidth: "400px", position: "relative", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
          >
            <button 
              onClick={() => setActiveCategory(null)} 
              style={{ position: "absolute", top: "16px", right: "16px", background: "#f3f4f6", border: "none", fontSize: "14px", fontWeight: "bold", width: "30px", height: "30px", borderRadius: "15px", cursor: "pointer", color: "#6b7280", display: "flex", justifyContent: "center", alignItems: "center" }}
            >
              ✕
            </button>
            <div style={{ fontSize: "24px", marginBottom: "8px", fontWeight: "bold" }}>
              {localSiteData.categories[activeCategory].icon} {localSiteData.categories[activeCategory].name}
            </div>
            
            <h4 style={{ margin: "20px 0 10px", color: localSiteData.categories[activeCategory].color, fontSize: "15px", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>🔑</span> 테마 키워드
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
              {(localSiteData.categories[activeCategory].keywords || ["기본 키워드"]).map((kw, i) => (
                <span key={i} style={{ padding: "6px 14px", backgroundColor: localSiteData.categories[activeCategory].bgColor || "#f3f4f6", color: localSiteData.categories[activeCategory].color || "#374151", borderRadius: "20px", fontSize: "13px", fontWeight: "bold" }}>
                  {kw}
                </span>
              ))}
            </div>

            <h4 style={{ margin: "20px 0 10px", color: "#374151", fontSize: "15px", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>📰</span> 관련 콘텐츠 목표
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {localSiteData.categories[activeCategory].items.map((item, i) => {
                const isCompleted = localSiteData.categories[activeCategory].completedItemIndexes?.includes(i);
                return (
                  <div key={i} 
                      onClick={() => isOwner && toggleItemCompletion(activeCategory, i)}
                      style={{ 
                        backgroundColor: isCompleted ? "#f3f4f6" : "#f9fafb", 
                        padding: "12px 14px", 
                        borderRadius: "12px", 
                        fontSize: "14px", 
                        color: isCompleted ? "#9ca3af" : "#4b5563", 
                        lineHeight: "1.5", 
                        borderLeft: isCompleted ? `3px solid #e5e7eb` : `3px solid ${localSiteData.categories[activeCategory].color}`,
                        cursor: isOwner ? "pointer" : "default",
                        textDecoration: isCompleted ? "line-through" : "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        transition: "all 0.2s"
                      }}
                  >
                    {isOwner && (
                       <input 
                         type="checkbox" 
                         checked={!!isCompleted} 
                         readOnly 
                         style={{ cursor: "pointer", margin: 0 }} 
                       />
                    )}
                    {!isOwner && isCompleted && <span style={{ fontSize: "12px" }}>✅</span>}
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
