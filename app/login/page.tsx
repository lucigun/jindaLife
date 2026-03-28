"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../utils/supabase/client";
import { defaultStructuredData } from "../../utils/defaultStructuredData";

export default function LoginPage() {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState(""); // 회원가입 시 고유 공유 주소
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  
  const router = useRouter();
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setMessage("Supabase 설정이 되지 않았습니다. (.env.local 확인)");
      setLoading(false);
      return;
    }

    if (isLoginView) {
      // 🟢 로그인 로직
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(error.message);
      } else {
        router.push("/admin");
        router.refresh();
      }
    } else {
      // 🔵 회원가입 로직
      if (!username.match(/^[a-z0-9_]+$/)) {
        setMessage("공유 주소 아이디는 영문 소문자, 숫자, 언더바(_)만 가능합니다.");
        setLoading(false);
        return;
      }

      // 1. 유저네임 중복 체크
      const { data: existingUser } = await supabase
        .from("structured_content")
        .select("id")
        .eq("username", username)
        .maybeSingle();

      if (existingUser) {
        setMessage("이미 사용중인 고유 아이디입니다. 다른 아이디를 입력해주세요.");
        setLoading(false);
        return;
      }

      // 2. Supabase Auth 가입
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) {
        setMessage(authError.message);
        setLoading(false);
        return;
      }

      // 3. User ID가 생성되었다면 기본 템플릿과 Username을 DB에 초기 생성
      if (authData.user) {
        const { error: dbError } = await supabase
          .from("structured_content")
          .insert({
            user_id: authData.user.id,
            username: username,
            data: defaultStructuredData
          });
          
        if (dbError) {
          setMessage("회원가입은 성공했으나 데이터베이스 저장 중 오류가 발생했습니다: " + dbError.message);
        } else {
          setMessage("회원가입 성공! 잠시 후 대시보드로 이동합니다.");
          setTimeout(() => {
            router.push("/admin");
            router.refresh();
          }, 1500);
        }
      }
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f0f4f8", fontFamily: "sans-serif" }}>
      <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", width: "360px" }}>
        <h2 style={{ textAlign: "center", color: "#1f2937", marginBottom: "8px", fontSize: "24px" }}>
          {isLoginView ? "🔑 로그인" : "📝 회원가입"}
        </h2>
        <p style={{ textAlign: "center", color: "#6b7280", fontSize: "14px", marginBottom: "24px" }}>
          {isLoginView ? "나만의 라이프맵 대시보드에 접속하세요" : "계정을 만들고 나만의 맵을 꾸며보세요"}
        </p>

        <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#4b5563", marginBottom: "4px" }}>이메일</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "12px", border: "1px solid #d1d5db", borderRadius: "6px", fontSize: "14px" }} 
              placeholder="example@email.com"
            />
          </div>
          
          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#4b5563", marginBottom: "4px" }}>비밀번호 (6자리 이상)</label>
            <input 
              type="password" 
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: "12px", border: "1px solid #d1d5db", borderRadius: "6px", fontSize: "14px" }} 
              placeholder="••••••••"
            />
          </div>

          {!isLoginView && (
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#4b5563", marginBottom: "4px" }}>공유용 고유 아이디 (URL 접속용)</label>
              <div style={{ display: "flex", alignItems: "center", border: "1px solid #d1d5db", borderRadius: "6px", overflow: "hidden" }}>
                <span style={{ backgroundColor: "#f3f4f6", padding: "12px 8px", fontSize: "13px", color: "#6b7280", borderRight: "1px solid #d1d5db" }}>jindalife.com/</span>
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().trim())}
                  style={{ width: "100%", padding: "12px 10px", border: "none", fontSize: "14px", outline: "none" }} 
                  placeholder="myname"
                />
              </div>
            </div>
          )}

          {message && (
            <div style={{ padding: "10px", backgroundColor: message.includes("성공") ? "#d1fae5" : "#fee2e2", color: message.includes("성공") ? "#065f46" : "#b91c1c", fontSize: "13px", borderRadius: "6px", textAlign: "center", fontWeight: "bold" }}>
              {message}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            style={{ marginTop: "8px", padding: "14px", backgroundColor: "#4f46e5", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", fontSize: "16px", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "처리중..." : (isLoginView ? "로그인" : "가입하고 시작하기")}
          </button>
        </form>

        <div style={{ marginTop: "20px", textAlign: "center", borderTop: "1px solid #e5e7eb", paddingTop: "20px" }}>
          <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
            {isLoginView ? "아직 계정이 없으신가요?" : "이미 계정이 있으신가요?"}
            <button 
              onClick={() => { setIsLoginView(!isLoginView); setMessage(""); }}
              style={{ background: "none", border: "none", color: "#4f46e5", fontWeight: "bold", marginLeft: "6px", cursor: "pointer", textDecoration: "underline" }}
            >
              {isLoginView ? "회원가입하기" : "로그인하기"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
