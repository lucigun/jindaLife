export interface ContentCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  items: string[];
}

export interface StructuredData {
  headerTitle: string;
  headerSubtitle: string;
  calendarTitle: string;
  calendarSubtitle: string;
  footerMessage: string;
  categories: ContentCategory[];
}

export const defaultStructuredData: StructuredData = {
  headerTitle: "키키융글의 2026",
  headerSubtitle: "5개 키워드로 키우는 나의 인생",
  calendarTitle: "🗓️ 4월 콘텐츠 캘린더",
  calendarSubtitle: "이번 달 올릴 것들",
  footerMessage: "총 15개 콘텐츠 🔑 키키키, 할 수 있어요!",
  categories: [
    {
      id: "family",
      name: "가족관계",
      icon: "🏠",
      color: "#F4845F",
      bgColor: "#FDE8DF",
      items: [
        "가족 취미 탐색 브이로그",
        "우리 가족 휴식 루틴 공개",
        "주말 가족 활동 기록"
      ]
    },
    {
      id: "parenting",
      name: "육아",
      icon: "👶",
      color: "#F7C59F",
      bgColor: "#FEF3E8",
      items: [
        "아이 영어 습관 D+1 기록",
        "꽃놀이 가서 나눈 대화",
        "초등 일기쓰기 어떻게 시작했나"
      ]
    },
    {
      id: "finance",
      name: "가정경제",
      icon: "💰",
      color: "#A8DADC",
      bgColor: "#E4F4F5",
      items: [
        "4월 식비 줄이기 도전 선언",
        "아동수당으로 ISA 투자한 이유",
        "월말 가정경제 결산"
      ]
    },
    {
      id: "work",
      name: "나의 일",
      icon: "💼",
      color: "#6A9AB0",
      bgColor: "#DFF0F6",
      items: [
        "나의 강점은 뭘까 — 3년 돌아보기",
        "키워드 컨설팅 상세페이지 만드는 과정",
        "홈페이지 오픈 D-day"
      ]
    },
    {
      id: "contents",
      name: "나의 콘텐츠",
      icon: "📱",
      color: "#B48EAD",
      bgColor: "#EFE3EC",
      items: [
        "4월 키워드 설정 공개",
        "키키블 3년 운영자가 인스타 새로 시작하는 이유",
        "이 계정 어떻게 바뀌는지 지켜봐줘"
      ]
    }
  ]
};
