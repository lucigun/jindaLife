"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../utils/supabase/client";
import { defaultStructuredData, StructuredData } from "../../utils/defaultStructuredData";

export default function AdminPage() {
  const [siteData, setSiteData] = useState<StructuredData>(defaultStructuredData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  
  const [userId, setUserId] = useState("");
  const [shareUsername, setShareUsername] = useState("");
  const [recordId, setRecordId] = useState<number | null>(null);

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    
    // 1. Get Logged in User
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push("/login");
      return;
    }
    
    setUserId(user.id);

    // 2. Get User's Data
    const { data } = await supabase
      .from("structured_content")
      .select("id, data, username")
      .eq("user_id", user.id)
      .maybeSingle();
    
    if (data) {
      setRecordId(data.id);
      setShareUsername(data.username);
      if (data.data) {
        setSiteData(data.data as StructuredData);
      }
    }
    setLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");
    
    const payload: any = { 
      user_id: userId,
      data: siteData 
    };
    if (recordId) payload.id = recordId;
    if (shareUsername) payload.username = shareUsername;

    const { error } = await supabase
      .from("structured_content")
      .upsert(payload);
      
    if (error) {
      setMessage("저장 실패: " + error.message);
    } else {
      setMessage(`✅ 성공! 아래 버튼을 눌러 공유 페이지를 확인하세요.`);
    }
    setSaving(false);
  }

  const updateMainField = (field: keyof StructuredData, value: string) => {
    setSiteData(prev => ({ ...prev, [field]: value }));
  };

  const updateCategoryItem = (catIndex: number, itemIndex: number, value: string) => {
    const newCategories = [...siteData.categories];
    newCategories[catIndex].items[itemIndex] = value;
    setSiteData({ ...siteData, categories: newCategories });
  };

  const addItemToCategory = (catIndex: number) => {
    const newCategories = [...siteData.categories];
    newCategories[catIndex].items.push("새로운 항목");
    setSiteData({ ...siteData, categories: newCategories });
  };

  const removeItemFromCategory = (catIndex: number, itemIndex: number) => {
    const newCategories = [...siteData.categories];
    newCategories[catIndex].items.splice(itemIndex, 1);
    setSiteData({ ...siteData, categories: newCategories });
  };

  const updateCategoryKeyword = (catIndex: number, keywordIndex: number, value: string) => {
    const newCategories = [...siteData.categories];
    if (!newCategories[catIndex].keywords) newCategories[catIndex].keywords = [];
    newCategories[catIndex].keywords[keywordIndex] = value;
    setSiteData({ ...siteData, categories: newCategories });
  };

  const addKeywordToCategory = (catIndex: number) => {
    const newCategories = [...siteData.categories];
    if (!newCategories[catIndex].keywords) newCategories[catIndex].keywords = [];
    newCategories[catIndex].keywords.push("새로운 키워드");
    setSiteData({ ...siteData, categories: newCategories });
  };

  const removeKeywordFromCategory = (catIndex: number, keywordIndex: number) => {
    const newCategories = [...siteData.categories];
    if (!newCategories[catIndex].keywords) newCategories[catIndex].keywords = [];
    newCategories[catIndex].keywords.splice(keywordIndex, 1);
    setSiteData({ ...siteData, categories: newCategories });
  };

  const updateCategoryName = (catIndex: number, value: string) => {
    const newCategories = [...siteData.categories];
    newCategories[catIndex].name = value;
    setSiteData({ ...siteData, categories: newCategories });
  }

  const addCategory = () => {
    const newCategories = [...siteData.categories];
    newCategories.push({
      id: `cat_${Date.now()}`,
      name: "새로운 분야",
      icon: "✨",
      color: "#4f46e5",
      bgColor: "#e0e7ff",
      keywords: ["새로운 키워드"],
      items: ["새로운 항목"]
    });
    setSiteData({ ...siteData, categories: newCategories });
  };

  const removeCategory = (catIndex: number) => {
    if (!window.confirm("이 분야를 정말 삭제하시겠습니까?")) return;
    const newCategories = [...siteData.categories];
    newCategories.splice(catIndex, 1);
    setSiteData({ ...siteData, categories: newCategories });
  };

  if (loading) {
    return <div style={{ padding: 40, textAlign: 'center', fontFamily: "sans-serif" }}>정보를 불러오는 중입니다...</div>;
  }

  return (
    <div style={{ padding: "30px", paddingBottom: "100px", maxWidth: "900px", margin: "0 auto", fontFamily: "sans-serif", backgroundColor: "#fdfdfd", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ddd", paddingBottom: "15px", marginBottom: "30px" }}>
        <h1 style={{ margin: 0, color: "#1f2937" }}>🧩 나만의 대시보드 관리</h1>
        <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
          <div style={{ display: "flex", alignItems: "center", marginRight: "10px", backgroundColor: "white", padding: "4px 8px", borderRadius: "6px", border: "1px solid #d1d5db" }}>
            <span style={{ color: "#6b7280", fontSize: "13px", fontWeight: "bold" }}>/</span>
            <input 
              value={shareUsername} 
              onChange={(e) => setShareUsername(e.target.value.toLowerCase().trim())} 
              placeholder="myname"
              style={{ width: "90px", padding: "4px 6px", border: "none", outline: "none", fontSize: "13px", fontWeight: "bold", color: "#4f46e5" }}
            />
          </div>
          <a href={shareUsername ? `/${shareUsername}` : "#"} target={shareUsername ? "_blank" : "_self"} onClick={(e) => { if(!shareUsername) { e.preventDefault(); alert("좌측에 나만의 영문 공유 주소(myname)를 입력한 뒤 먼저 '저장' 버튼을 눌러주세요!"); } }} rel="noreferrer" style={{ padding: "8px 16px", background: "#f3f4f6", color: "#374151", textDecoration: "none", borderRadius: "6px", fontWeight: "bold" }}>내 웹사이트 보기💻</a>
          <button onClick={handleLogout} style={{ padding: "8px 16px", background: "#ef4444", color: "white", border: "none", cursor: "pointer", borderRadius: "6px", fontWeight: "bold" }}>로그아웃🚪</button>
        </div>
      </div>
      
      <div style={{ position: "fixed", bottom: "30px", right: "30px", zIndex: 1000 }}>
        <button onClick={handleSave} disabled={saving || loading} style={{ padding: "16px 32px", background: "#4f46e5", color: "white", border: "none", borderRadius: "30px", cursor: (saving) ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "18px", boxShadow: "0 8px 24px rgba(79, 70, 229, 0.4)", transition: "all 0.2s ease-in-out" }}>
          {saving ? "저장 중..." : "🚀 변경사항 저장하기"}
        </button>
      </div>

      {message && <div style={{ marginBottom: "20px", padding: "12px", borderRadius: "8px", backgroundColor: message.includes("성공") ? "#d1fae5" : "#fee2e2", color: message.includes("성공") ? "#065f46" : "#991b1b", fontWeight: "bold" }}>{message}</div>}

      <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
        
        <section style={{ backgroundColor: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", border: "1px solid #f3f4f6" }}>
          <h2 style={{ marginTop: 0, fontSize: "18px", color: "#374151", marginBottom: "16px" }}>📌 1. 메인 헤더 타이틀</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", color: "#6b7280", marginBottom: "4px" }}>큰 제목 (Title)</label>
              <input style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "15px" }} value={siteData.headerTitle} onChange={(e) => updateMainField('headerTitle', e.target.value)} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", color: "#6b7280", marginBottom: "4px" }}>작은 제목 (Subtitle)</label>
              <input style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }} value={siteData.headerSubtitle} onChange={(e) => updateMainField('headerSubtitle', e.target.value)} />
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", border: "1px solid #f3f4f6" }}>
          <h2 style={{ marginTop: 0, fontSize: "18px", color: "#374151", marginBottom: "16px" }}>🗓 2. 캘린더 헤더 & 푸터</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", color: "#6b7280", marginBottom: "4px" }}>캘린더 제목</label>
              <input style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }} value={siteData.calendarTitle} onChange={(e) => updateMainField('calendarTitle', e.target.value)} />
            </div>
              <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", color: "#6b7280", marginBottom: "4px" }}>캘린더 소제목</label>
              <input style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }} value={siteData.calendarSubtitle} onChange={(e) => updateMainField('calendarSubtitle', e.target.value)} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", color: "#6b7280", marginBottom: "4px" }}>최하단 푸터 문구</label>
              <input style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }} value={siteData.footerMessage} onChange={(e) => updateMainField('footerMessage', e.target.value)} />
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", border: "1px solid #f3f4f6" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h2 style={{ marginTop: 0, fontSize: "18px", color: "#374151", marginBottom: 0 }}>📋 3. 분야별 세부 콘텐츠 조율</h2>
            <button onClick={addCategory} style={{ padding: "8px 16px", background: "#f3f4f6", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "14px" }}>+ 분야 추가</button>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
            {siteData.categories.map((cat, catIdx) => (
              <div key={cat.id} style={{ border: `1px solid ${cat.bgColor}`, padding: "16px", borderRadius: "8px", borderLeft: `4px solid ${cat.color}` }}>
                <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "10px", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span style={{ fontSize: "20px" }}>{cat.icon}</span>
                    <input 
                      value={cat.name} 
                      onChange={(e) => updateCategoryName(catIdx, e.target.value)}
                      style={{ padding: "6px 10px", border: "1px solid #e5e7eb", borderRadius: "4px", fontSize: "15px", fontWeight: "bold", color: cat.color }}
                    />
                  </div>
                  <button onClick={() => removeCategory(catIdx)} style={{ background: "#fee2e2", color: "#991b1b", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }}>분야 삭제</button>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px", padding: "12px", background: cat.bgColor || "#f9fafb", borderRadius: "6px" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", color: cat.color || "#374151" }}>🔑 테마 키워드 (클릭 시 펼쳐지는 레이어 상단)</h3>
                  {(cat.keywords || []).map((keyword, kwIdx) => (
                    <div key={kwIdx} style={{ display: "flex", gap: "8px" }}>
                      <input 
                        value={keyword} 
                        onChange={(e) => updateCategoryKeyword(catIdx, kwIdx, e.target.value)}
                        style={{ flex: 1, padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: "4px", fontSize: "13px" }}
                      />
                      <button onClick={() => removeKeywordFromCategory(catIdx, kwIdx)} style={{ background: "#fee2e2", color: "#991b1b", border: "none", padding: "0 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>삭제</button>
                    </div>
                  ))}
                  <button onClick={() => addKeywordToCategory(catIdx)} style={{ marginTop: "4px", padding: "8px", background: "white", color: cat.color || "#4b5563", border: `1px dashed ${cat.color || "#9ca3af"}`, borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>+ 키워드 추가</button>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "16px", padding: "12px", background: "white", border: "1px solid #e5e7eb", borderRadius: "6px" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", color: "#374151" }}>📰 추천 콘텐츠 (기본 리스트 노출)</h3>
                  {cat.items.map((item, itemIdx) => (
                    <div key={itemIdx} style={{ display: "flex", gap: "8px" }}>
                      <input 
                        value={item} 
                        onChange={(e) => updateCategoryItem(catIdx, itemIdx, e.target.value)}
                        style={{ flex: 1, padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: "4px", fontSize: "13px" }}
                      />
                      <button onClick={() => removeItemFromCategory(catIdx, itemIdx)} style={{ background: "#fee2e2", color: "#991b1b", border: "none", padding: "0 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>삭제</button>
                    </div>
                  ))}
                  <button onClick={() => addItemToCategory(catIdx)} style={{ marginTop: "4px", padding: "8px", background: "#f3f4f6", color: "#4b5563", border: "1px dashed #9ca3af", borderRadius: "4px", cursor: "pointer" }}>+ 추가</button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
