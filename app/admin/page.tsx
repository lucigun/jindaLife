"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import { defaultStructuredData, StructuredData } from "../../utils/defaultStructuredData";

export default function Admin2Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [siteData, setSiteData] = useState<StructuredData>(defaultStructuredData);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (username === "jinda" && password === "jinda!0719") {
      setIsAuthenticated(true);
      setAuthError("");
      loadData();
    } else {
      setAuthError("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  }

  async function loadData() {
    setLoading(true);
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setLoading(false);
      setMessage("⚠️ Supabase 환경 변수가 설정되지 않았습니다. 기본값을 표시합니다.");
      return;
    }

    const { data } = await supabase
      .from("structured_content")
      .select("data")
      .eq("id", 1)
      .single();
    
    if (data && data.data) {
      setSiteData(data.data as StructuredData);
    }
    setLoading(false);
  }

  async function handleSave() {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setMessage("오류: Supabase 연결 정보가 없습니다.");
      return;
    }

    setSaving(true);
    setMessage("");
    
    const { error } = await supabase
      .from("structured_content")
      .upsert({ id: 1, data: siteData });
      
    if (error) {
      setMessage("저장 실패: " + error.message);
    } else {
      setMessage("✅ 성공적으로 저장되었습니다! 메인 페이지(/)에서 확인하세요.");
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

  if (!isAuthenticated) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f0f4f8", fontFamily: "sans-serif" }}>
        <form onSubmit={handleLogin} style={{ backgroundColor: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "320px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 style={{ margin: "0 0 10px", textAlign: "center", color: "#333" }}>어드민2 (구조화 데이터) 로그인</h2>
          <input type="text" placeholder="아이디" value={username} onChange={(e) => setUsername(e.target.value)} style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "6px" }} />
          <input type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "6px" }} />
          {authError && <div style={{ color: "red", fontSize: "12px", textAlign: "center" }}>{authError}</div>}
          <button type="submit" style={{ padding: "12px", backgroundColor: "#4f46e5", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>로그인</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px", paddingBottom: "100px", maxWidth: "900px", margin: "0 auto", fontFamily: "sans-serif", backgroundColor: "#fdfdfd", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ddd", paddingBottom: "15px", marginBottom: "30px" }}>
        <h1 style={{ margin: 0, color: "#1f2937" }}>🧩 어드민 2.0 (구조화된 데이터 관리)</h1>
        <div style={{display: 'flex', gap: '10px'}}>
          <a href="/" target="_blank" style={{ padding: "8px 16px", background: "#f3f4f6", color: "#374151", textDecoration: "none", borderRadius: "6px", fontWeight: "bold" }}>메인 웹사이트 확인하기</a>
          <button onClick={() => setIsAuthenticated(false)} style={{ padding: "8px 16px", background: "#ef4444", color: "white", border: "none", cursor: "pointer", borderRadius: "6px", fontWeight: "bold" }}>로그아웃</button>
        </div>
      </div>
      
      <div style={{ position: "fixed", bottom: "30px", right: "30px", zIndex: 1000 }}>
        <button onClick={handleSave} disabled={saving || loading} style={{ padding: "16px 32px", background: "#4f46e5", color: "white", border: "none", borderRadius: "30px", cursor: (saving || loading) ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "18px", boxShadow: "0 8px 24px rgba(79, 70, 229, 0.4)", transition: "all 0.2s ease-in-out" }}>
          {saving ? "저장 중..." : "🚀 변경사항 저장하기"}
        </button>
      </div>

      {message && <div style={{ marginBottom: "20px", padding: "12px", borderRadius: "8px", backgroundColor: message.includes("성공") ? "#d1fae5" : "#fee2e2", color: message.includes("성공") ? "#065f46" : "#991b1b", fontWeight: "bold" }}>{message}</div>}

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center', backgroundColor: "#f3f4f6", borderRadius: "8px" }}>데이터를 불러오는 중입니다...</div>
      ) : (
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
            <h2 style={{ marginTop: 0, fontSize: "18px", color: "#374151", marginBottom: "16px" }}>📋 3. 5가지 분야별 세부 콘텐츠 조율</h2>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
              {siteData.categories.map((cat, catIdx) => (
                <div key={cat.id} style={{ border: `1px solid ${cat.bgColor}`, padding: "16px", borderRadius: "8px", borderLeft: `4px solid ${cat.color}` }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "10px" }}>
                    <span style={{ fontSize: "20px" }}>{cat.icon}</span>
                    <input 
                      value={cat.name} 
                      onChange={(e) => updateCategoryName(catIdx, e.target.value)}
                      style={{ padding: "6px 10px", border: "1px solid #e5e7eb", borderRadius: "4px", fontSize: "15px", fontWeight: "bold", color: cat.color }}
                    />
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
      )}
    </div>
  );
}
