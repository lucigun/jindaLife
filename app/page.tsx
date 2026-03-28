import { createClient } from "../utils/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // 로그인 상태라면 본인의 어드민 페이지로 자동 리다이렉트
  if (user) {
    redirect("/admin");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#fdf8f6", fontFamily: "sans-serif", padding: "20px" }}>
      <div style={{ textAlign: "center", maxWidth: "480px" }}>
        <h1 style={{ fontSize: "36px", color: "#1f2937", marginBottom: "16px", fontWeight: "900" }}>나만의 라이프맵 설계소</h1>
        <p style={{ fontSize: "16px", color: "#4b5563", lineHeight: "1.6", marginBottom: "32px" }}>
          복잡한 일상, 깔끔하게 정리해볼까요? <br/>
          회원가입하고 당신만의 카테고리와 키워드를 담은<br/>아름다운 라이프 맵을 무료로 만들어보세요.
        </p>
        
        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          <Link href="/login" style={{ padding: "16px 32px", backgroundColor: "#f4845f", color: "white", borderRadius: "30px", fontSize: "18px", fontWeight: "bold", textDecoration: "none", boxShadow: "0 4px 15px rgba(244, 132, 95, 0.4)" }}>
            지금 시작하기 (무료)
          </Link>
        </div>
        
        <div style={{ marginTop: "40px", padding: "24px", backgroundColor: "white", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", textAlign: "left" }}>
          <h3 style={{ fontSize: "16px", color: "#1f2937", marginTop: 0, marginBottom: "12px" }}>💡 이 서비스의 특징</h3>
          <ul style={{ paddingLeft: "20px", margin: 0, color: "#4b5563", fontSize: "14px", lineHeight: "1.8" }}>
            <li>코드 한 줄 몰라도 예쁜 캘린더 생성</li>
            <li>원하는 테마 색상, 아이콘 지원 (준비중)</li>
            <li>나만의 고유 접속 주소 <strong>(jindalife.com/아이디)</strong> 무료 제공</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
