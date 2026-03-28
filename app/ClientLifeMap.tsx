"use client";

import { useState } from "react";
import { StructuredData } from "../utils/defaultStructuredData";

export default function ClientLifeMap({ siteData }: { siteData: StructuredData }) {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, rgb(253, 246, 240) 0%, rgb(240, 244, 248) 100%)", fontFamily: "'Noto Sans KR', sans-serif", padding: "24px 16px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700;900&display=swap" rel="stylesheet" />
      
      {/* 헤더 섹션 */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <div style={{ display: "inline-block", background: "white", borderRadius: "20px", padding: "6px 16px", fontSize: "12px", color: "rgb(180, 142, 173)", fontWeight: 700, letterSpacing: "1px", marginBottom: "8px", boxShadow: "rgba(180, 142, 173, 0.2) 0px 2px 8px" }}>
          🔑 MY LIFE MAP
        </div>
        <h1 style={{ fontSize: "22px", fontWeight: 900, color: "rgb(45, 45, 45)", margin: "0px 0px 4px", letterSpacing: "-0.5px" }}>{siteData.headerTitle}</h1>
        <p style={{ fontSize: "13px", color: "rgb(136, 136, 136)", margin: "0px" }}>{siteData.headerSubtitle}</p>
      </div>

      {/* SVG 차트 섹션 */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <svg width="320" height="320" viewBox="0 0 320 320">
          <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(0)}>
            <path d="M 30 159.99999999999997 A 130 130 0 0 1 119.82779073125684 36.36265288163003 L 139.91389536562843 98.18132644081501 A 65 65 0 0 0 95 160 Z" fill="#FDE8DF" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
            <text x="81.12084304844264" y="102.69093790148386" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#F4845F" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[0]?.icon}</text>
            <text x="81.12084304844264" y="116.69093790148386" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#F4845F" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[0]?.name}</text>
          </g>
          <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(1)}>
            <path d="M 119.82779073125684 36.36265288163003 A 130 130 0 0 1 265.1722092687432 83.5879172019785 L 212.5861046343716 121.79395860098924 A 65 65 0 0 0 139.91389536562843 98.18132644081501 Z" fill="#FEF3E8" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
            <text x="190.12915695155738" y="67.27198966122253" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#F7C59F" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[1]?.icon}</text>
            <text x="190.12915695155738" y="81.27198966122253" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#F7C59F" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[1]?.name}</text>
          </g>
          <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(2)}>
            <path d="M 265.1722092687432 83.5879172019785 A 130 130 0 0 1 265.1722092687432 236.41208279802152 L 212.5861046343716 198.20604139901076 A 65 65 0 0 0 212.5861046343716 121.79395860098924 Z" fill="#E4F4F5" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
            <text x="257.5" y="160" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#A8DADC" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[2]?.icon}</text>
            <text x="257.5" y="174" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#A8DADC" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[2]?.name}</text>
          </g>
          <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(3)}>
            <path d="M 265.1722092687432 236.41208279802152 A 130 130 0 0 1 119.82779073125684 283.63734711837 L 139.91389536562843 221.818673559185 A 65 65 0 0 0 212.5861046343716 198.20604139901076 Z" fill="#DFF0F6" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
            <text x="190.12915695155738" y="252.72801033877747" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#6A9AB0" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[3]?.icon}</text>
            <text x="190.12915695155738" y="266.7280103387775" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#6A9AB0" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[3]?.name}</text>
          </g>
          <g style={{ cursor: "pointer" }} onClick={() => setActiveCategory(4)}>
            <path d="M 119.82779073125684 283.63734711837 A 130 130 0 0 1 30 160.00000000000003 L 95 160 A 65 65 0 0 0 139.91389536562843 221.818673559185 Z" fill="#EFE3EC" stroke="white" strokeWidth="3" style={{ transition: "0.3s" }}></path>
            <text x="81.12084304844264" y="217.30906209851614" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#B48EAD" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[4]?.icon}</text>
            <text x="81.12084304844264" y="231.30906209851614" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill="#B48EAD" style={{ pointerEvents: "none", transition: "0.3s" }}>{siteData.categories[4]?.name}</text>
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
        <h3 style={{ fontSize: "14px", fontWeight: 800, color: "rgb(45, 45, 45)", margin: "0px 0px 4px" }}>{siteData.calendarTitle}</h3>
        <p style={{ fontSize: "11px", color: "rgb(170, 170, 170)", margin: "0px 0px 14px" }}>{siteData.calendarSubtitle}</p>
        
        {siteData.categories.map((category) => (
          <div key={category.id} style={{ marginBottom: "14px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: category.color, marginBottom: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: category.color }}></div>
              {category.icon} {category.name}
            </div>
            {category.items.map((item, idx) => (
              <div key={idx} style={{ fontSize: "12px", color: "rgb(85, 85, 85)", padding: "6px 10px", borderLeft: `2px solid ${category.bgColor}`, marginBottom: "4px", lineHeight: "1.5" }}>
                {item}
              </div>
            ))}
          </div>
        ))}
        
        <div style={{ marginTop: "16px", padding: "12px", background: "rgb(248, 244, 251)", borderRadius: "12px", fontSize: "12px", color: "rgb(180, 142, 173)", fontWeight: 600, textAlign: "center" }}>
          {siteData.footerMessage}
        </div>
      </div>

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
              {siteData.categories[activeCategory].icon} {siteData.categories[activeCategory].name}
            </div>
            
            <h4 style={{ margin: "20px 0 10px", color: siteData.categories[activeCategory].color, fontSize: "15px", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>🔑</span> 테마 키워드
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
              {(siteData.categories[activeCategory].keywords || ["기본 키워드"]).map((kw, i) => (
                <span key={i} style={{ padding: "6px 14px", backgroundColor: siteData.categories[activeCategory].bgColor || "#f3f4f6", color: siteData.categories[activeCategory].color || "#374151", borderRadius: "20px", fontSize: "13px", fontWeight: "bold" }}>
                  {kw}
                </span>
              ))}
            </div>

            <h4 style={{ margin: "20px 0 10px", color: "#374151", fontSize: "15px", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>📰</span> 관련 콘텐츠 목표
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {siteData.categories[activeCategory].items.map((item, i) => (
                <div key={i} style={{ backgroundColor: "#f9fafb", padding: "12px 14px", borderRadius: "12px", fontSize: "14px", color: "#4b5563", lineHeight: "1.5", borderLeft: `3px solid ${siteData.categories[activeCategory].color}` }}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
