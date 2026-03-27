"use client";

import { useState } from "react";
import { supabase } from "../../utils/supabase";
import { defaultHtml } from "../../utils/defaultHtml";

export default function AdminPage() {
  // 인증 관련 상태
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // 에디터 관련 상태
  const [htmlContent, setHtmlContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // 로그인 처리
  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (username === "jinda" && password === "jinda!0719") {
      setIsAuthenticated(true);
      setAuthError("");
      loadData(); // 로그인 성공 시 데이터 불러오기 시작
    } else {
      setAuthError("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  }

  // 데이터 불러오기
  async function loadData() {
    setLoading(true);
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setHtmlContent(defaultHtml);
      setLoading(false);
      setMessage("⚠️ Supabase 환경 변수가 설정되지 않았습니다. 로컬 기본 HTML을 표시합니다.");
      return;
    }

    const { data, error } = await supabase
      .from("page_data")
      .select("html_content")
      .eq("id", 1)
      .single();
    
    if (data && data.html_content) {
      setHtmlContent(data.html_content);
    } else {
      setHtmlContent(defaultHtml); // 데이터가 없으면 제공된 기본 HTML 표시
    }
    setLoading(false);
  }

  // 데이터 저장하기
  async function handleSave() {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setMessage("오류: Supabase 연결 정보가 없습니다.");
      return;
    }

    setSaving(true);
    setMessage("");
    
    const { error } = await supabase
      .from("page_data")
      .upsert({ id: 1, html_content: htmlContent });
      
    if (error) {
      setMessage("저장 실패: " + error.message);
    } else {
      setMessage("✅ 즉시 파이프라인 전송 완료! 메인 페이지를 새로고침 해보세요.");
    }
    setSaving(false);
  }

  // 1. 로그인 화면 렌더링
  if (!isAuthenticated) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f0f4f8", fontFamily: "sans-serif" }}>
        <form onSubmit={handleLogin} style={{ backgroundColor: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "320px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 style={{ margin: "0 0 10px", textAlign: "center", color: "#333" }}>어드민 로그인</h2>
          <input 
            type="text" 
            placeholder="아이디" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "14px" }}
          />
          <input 
            type="password" 
            placeholder="비밀번호" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "14px" }}
          />
          {authError && <div style={{ color: "red", fontSize: "12px", textAlign: "center" }}>{authError}</div>}
          <button type="submit" style={{ padding: "12px", backgroundColor: "#F4845F", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }}>
            로그인
          </button>
        </form>
      </div>
    );
  }

  // 2. 관리자 에디터 접속 시
  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ddd", paddingBottom: "10px", marginBottom: "20px" }}>
        <h1 style={{ margin: 0 }}>🛠 마크업 어드민</h1>
        <button onClick={() => setIsAuthenticated(false)} style={{ padding: "6px 12px", background: "#eee", border: "none", cursor: "pointer", borderRadius: "4px" }}>로그아웃</button>
      </div>
      
      <p style={{ color: "#666" }}>전달받으신 코드를 직접 수정하고 저장하면 빌드(Build) 없이 메인 화면에 즉각 전송됩니다.</p>
      
      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "15px" }}>
        <button 
          onClick={handleSave} 
          disabled={saving || loading}
          style={{ padding: "10px 24px", background: "#F4845F", color: "white", border: "none", borderRadius: "8px", cursor: (saving || loading) ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "16px" }}
        >
          {saving ? "저장 중..." : "변경사항 즉시 덮어쓰기"}
        </button>
        <a href="/" target="_blank" style={{ color: "#3b82f6", textDecoration: "underline", fontWeight: "bold" }}>메인 웹사이트(고객뷰보기) 이동</a>
      </div>

      {message && <div style={{ marginBottom: "15px", padding: "10px", borderRadius: "6px", backgroundColor: message.includes("성공") ? "#e6fffa" : "#fff5f5", color: message.includes("성공") ? "#2c7a7b" : "#c53030", fontWeight: "bold" }}>{message}</div>}

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center', backgroundColor: "#f9f9f9", borderRadius: "8px" }}>데이터를 불러오는 중입니다...</div>
      ) : (
        <textarea 
          value={htmlContent}
          onChange={(e) => setHtmlContent(e.target.value)}
          spellCheck="false"
          style={{ width: "100%", height: "60vh", fontFamily: "monospace", padding: "15px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", lineHeight: "1.5", backgroundColor: "#f9f9f9" }}
        />
      )}
    </div>
  );
}
