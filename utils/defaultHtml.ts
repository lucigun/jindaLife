export const defaultHtml = `<div style="min-height: 100vh; background: linear-gradient(135deg, rgb(253, 246, 240) 0%, rgb(240, 244, 248) 100%); font-family: 'Noto Sans KR', sans-serif; padding: 24px 16px;">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700;900&display=swap" rel="stylesheet">
  <div style="text-align: center; margin-bottom: 20px;">
    <div style="display: inline-block; background: white; border-radius: 20px; padding: 6px 16px; font-size: 12px; color: rgb(180, 142, 173); font-weight: 700; letter-spacing: 1px; margin-bottom: 8px; box-shadow: rgba(180, 142, 173, 0.2) 0px 2px 8px;">🔑 MY LIFE MAP</div>
    <h1 style="font-size: 22px; font-weight: 900; color: rgb(45, 45, 45); margin: 0px 0px 4px; letter-spacing: -0.5px;">키키융글의 2026</h1>
    <p style="font-size: 13px; color: rgb(136, 136, 136); margin: 0px;">5개 키워드로 키우는 나의 인생</p>
  </div>
  <div style="display: flex; justify-content: center; margin-bottom: 20px; position: relative;">
    <svg width="320" height="320" viewBox="0 0 320 320">
      <g id="pie-family" style="cursor: pointer; transition: 0.3s;" onclick="toggleCategory('family')">
        <path d="M 30 159.99999999999997 A 130 130 0 0 1 119.82779073125684 36.36265288163003 L 139.91389536562843 98.18132644081501 A 65 65 0 0 0 95 160 Z" fill="#FDE8DF" stroke="white" stroke-width="3"></path>
        <text x="81.12" y="102.69" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#F4845F" style="pointer-events: none;">🏠</text>
        <text x="81.12" y="116.69" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="600" fill="#F4845F" style="pointer-events: none;">가족관계</text>
      </g>
      <g id="pie-parenting" style="cursor: pointer; transition: 0.3s;" onclick="toggleCategory('parenting')">
        <path d="M 119.82779073125684 36.36265288163003 A 130 130 0 0 1 265.1722092687432 83.5879172019785 L 212.5861046343716 121.79395860098924 A 65 65 0 0 0 139.91389536562843 98.18132644081501 Z" fill="#FEF3E8" stroke="white" stroke-width="3"></path>
        <text x="190.13" y="67.27" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#F7C59F" style="pointer-events: none;">👶</text>
        <text x="190.13" y="81.27" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="600" fill="#F7C59F" style="pointer-events: none;">육아</text>
      </g>
      <g id="pie-finance" style="cursor: pointer; transition: 0.3s;" onclick="toggleCategory('finance')">
        <path d="M 265.1722092687432 83.5879172019785 A 130 130 0 0 1 265.1722092687432 236.41208279802152 L 212.5861046343716 198.20604139901076 A 65 65 0 0 0 212.5861046343716 121.79395860098924 Z" fill="#E4F4F5" stroke="white" stroke-width="3"></path>
        <text x="257.5" y="160" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#A8DADC" style="pointer-events: none;">💰</text>
        <text x="257.5" y="174" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="600" fill="#A8DADC" style="pointer-events: none;">가정경제</text>
      </g>
      <g id="pie-work" style="cursor: pointer; transition: 0.3s;" onclick="toggleCategory('work')">
        <path d="M 265.1722092687432 236.41208279802152 A 130 130 0 0 1 119.82779073125684 283.63734711837 L 139.91389536562843 221.818673559185 A 65 65 0 0 0 212.5861046343716 198.20604139901076 Z" fill="#DFF0F6" stroke="white" stroke-width="3"></path>
        <text x="190.13" y="252.73" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#6A9AB0" style="pointer-events: none;">💼</text>
        <text x="190.13" y="266.73" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="600" fill="#6A9AB0" style="pointer-events: none;">나의 일</text>
      </g>
      <g id="pie-contents" style="cursor: pointer; transition: 0.3s;" onclick="toggleCategory('contents')">
        <path d="M 119.82779073125684 283.63734711837 A 130 130 0 0 1 30 160.00000000000003 L 95 160 A 65 65 0 0 0 139.91389536562843 221.818673559185 Z" fill="#EFE3EC" stroke="white" stroke-width="3"></path>
        <text x="81.12" y="217.31" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#B48EAD" style="pointer-events: none;">📱</text>
        <text x="81.12" y="231.31" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="600" fill="#B48EAD" style="pointer-events: none;">나의 콘텐츠</text>
      </g>
      <circle cx="160" cy="160" r="61" fill="white"></circle>
      <text x="160" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#2d2d2d">나를 키우는</text>
      <text x="160" y="162" text-anchor="middle" font-size="13" font-weight="900" fill="#2d2d2d">건강한</text>
      <text x="160" y="178" text-anchor="middle" font-size="13" font-weight="900" fill="#B48EAD">2026년</text>
      <text x="160" y="194" text-anchor="middle" font-size="9" fill="#aaa">키워드로 키우자 🔑</text>
    </svg>
  </div>
  <p id="helper-text" style="text-align: center; font-size: 12px; color: rgb(170, 170, 170); margin-bottom: 16px; min-height: 20px;">섹션을 탭하면 4월 키워드를 볼 수 있어요 👆</p>

  <!-- Layers Container -->
  <div id="layers-container">
    
    <!-- Family -->
    <div id="layer-family" class="category-layer" style="display: none; background: white; border-radius: 16px; padding: 20px; margin-bottom: 20px; border-top: 4px solid #F4845F; border-left: 1px solid #F4845F; border-right: 1px solid #F4845F; border-bottom: 1px solid #F4845F; box-shadow: rgba(0, 0, 0, 0.08) 0px 8px 24px; animation: fadeIn 0.3s ease-out;">
      <h2 style="font-size: 16px; font-weight: 800; color: rgb(45, 45, 45); margin: 0px 0px 6px; display: flex; align-items: center; gap: 6px;">🏠 가족관계</h2>
      <div style="margin-bottom: 16px;">
        <p style="font-size: 11px; color: rgb(170, 170, 170); margin: 0px 0px 8px;">4월 키워드</p>
        <div style="background: #FDE8DF; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #F4845F; margin-right: 8px; font-size: 12px;">01</span>휴식 잘 취하기</div>
        <div style="background: #FDE8DF; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #F4845F; margin-right: 8px; font-size: 12px;">02</span>가족 취미 만들기</div>
        <div style="background: #FDE8DF; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #F4845F; margin-right: 8px; font-size: 12px;">03</span>함께하는 시간 설계</div>
      </div>
      <div>
        <p style="font-size: 11px; color: rgb(136, 136, 136); margin: 0px 0px 8px; display: flex; align-items: center; gap: 4px;"><span style="width: 4px; height: 12px; background: #F4845F; display: inline-block;"></span>추천 콘텐츠</p>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #F4845F; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">가족 취미 탐색 브이로그</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #F4845F; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">우리 가족 휴식 루틴 공개</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #F4845F; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">주말 가족 활동 기록</span></div>
      </div>
    </div>

    <!-- Parenting -->
    <div id="layer-parenting" class="category-layer" style="display: none; background: white; border-radius: 16px; padding: 20px; margin-bottom: 20px; border-top: 4px solid #F7C59F; border-left: 1px solid #F7C59F; border-right: 1px solid #F7C59F; border-bottom: 1px solid #F7C59F; box-shadow: rgba(0, 0, 0, 0.08) 0px 8px 24px; animation: fadeIn 0.3s ease-out;">
      <h2 style="font-size: 16px; font-weight: 800; color: rgb(45, 45, 45); margin: 0px 0px 6px; display: flex; align-items: center; gap: 6px;">👶 육아</h2>
      <div style="margin-bottom: 16px;">
        <p style="font-size: 11px; color: rgb(170, 170, 170); margin: 0px 0px 8px;">4월 키워드</p>
        <div style="background: #FEF3E8; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #F7C59F; margin-right: 8px; font-size: 12px;">01</span>영어 습관 만들기</div>
        <div style="background: #FEF3E8; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #F7C59F; margin-right: 8px; font-size: 12px;">02</span>일기쓰기 시작</div>
        <div style="background: #FEF3E8; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #F7C59F; margin-right: 8px; font-size: 12px;">03</span>꽃놀이 대화 주제</div>
      </div>
      <div>
        <p style="font-size: 11px; color: rgb(136, 136, 136); margin: 0px 0px 8px; display: flex; align-items: center; gap: 4px;"><span style="width: 4px; height: 12px; background: #F7C59F; display: inline-block;"></span>추천 콘텐츠</p>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #F7C59F; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">아이 영어 습관 D+1 기록</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #F7C59F; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">꽃놀이 가서 나눈 대화</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #F7C59F; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">초등 일기쓰기 어떻게 시작했나</span></div>
      </div>
    </div>

    <!-- Finance -->
    <div id="layer-finance" class="category-layer" style="display: none; background: white; border-radius: 16px; padding: 20px; margin-bottom: 20px; border-top: 4px solid #A8DADC; border-left: 1px solid #A8DADC; border-right: 1px solid #A8DADC; border-bottom: 1px solid #A8DADC; box-shadow: rgba(0, 0, 0, 0.08) 0px 8px 24px; animation: fadeIn 0.3s ease-out;">
      <h2 style="font-size: 16px; font-weight: 800; color: rgb(45, 45, 45); margin: 0px 0px 6px; display: flex; align-items: center; gap: 6px;">💰 가정경제</h2>
      <div style="margin-bottom: 16px;">
        <p style="font-size: 11px; color: rgb(170, 170, 170); margin: 0px 0px 8px;">4월 키워드</p>
        <div style="background: #E4F4F5; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #A8DADC; margin-right: 8px; font-size: 12px;">01</span>식비 다시 줄이기</div>
        <div style="background: #E4F4F5; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #A8DADC; margin-right: 8px; font-size: 12px;">02</span>ISA 투자 시작</div>
        <div style="background: #E4F4F5; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #A8DADC; margin-right: 8px; font-size: 12px;">03</span>17년생 아동수당 활용</div>
      </div>
      <div>
        <p style="font-size: 11px; color: rgb(136, 136, 136); margin: 0px 0px 8px; display: flex; align-items: center; gap: 4px;"><span style="width: 4px; height: 12px; background: #A8DADC; display: inline-block;"></span>추천 콘텐츠</p>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #A8DADC; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">4월 식비 줄이기 도전 선언</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #A8DADC; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">아동수당으로 ISA 투자한 이유</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #A8DADC; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">월말 가정경제 결산</span></div>
      </div>
    </div>

    <!-- Work -->
    <div id="layer-work" class="category-layer" style="display: none; background: white; border-radius: 16px; padding: 20px; margin-bottom: 20px; border-top: 4px solid #6A9AB0; border-left: 1px solid #6A9AB0; border-right: 1px solid #6A9AB0; border-bottom: 1px solid #6A9AB0; box-shadow: rgba(0, 0, 0, 0.08) 0px 8px 24px; animation: fadeIn 0.3s ease-out;">
      <h2 style="font-size: 16px; font-weight: 800; color: rgb(45, 45, 45); margin: 0px 0px 6px; display: flex; align-items: center; gap: 6px;">💼 나의 일</h2>
      <div style="margin-bottom: 16px;">
        <p style="font-size: 11px; color: rgb(170, 170, 170); margin: 0px 0px 8px;">4월 키워드</p>
        <div style="background: #DFF0F6; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #6A9AB0; margin-right: 8px; font-size: 12px;">01</span>나의 강점 정리</div>
        <div style="background: #DFF0F6; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #6A9AB0; margin-right: 8px; font-size: 12px;">02</span>키워드컨설팅 상세페이지</div>
        <div style="background: #DFF0F6; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #6A9AB0; margin-right: 8px; font-size: 12px;">03</span>홈페이지 오픈</div>
      </div>
      <div>
        <p style="font-size: 11px; color: rgb(136, 136, 136); margin: 0px 0px 8px; display: flex; align-items: center; gap: 4px;"><span style="width: 4px; height: 12px; background: #6A9AB0; display: inline-block;"></span>추천 콘텐츠</p>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #6A9AB0; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">나의 강점은 뭘까 — 3년 돌아보기</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #6A9AB0; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">키워드 컨설팅 상세페이지 만드는 과정</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #6A9AB0; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">홈페이지 오픈 D-day</span></div>
      </div>
    </div>

    <!-- Contents -->
    <div id="layer-contents" class="category-layer" style="display: none; background: white; border-radius: 16px; padding: 20px; margin-bottom: 20px; border-top: 4px solid #B48EAD; border-left: 1px solid #B48EAD; border-right: 1px solid #B48EAD; border-bottom: 1px solid #B48EAD; box-shadow: rgba(0, 0, 0, 0.08) 0px 8px 24px; animation: fadeIn 0.3s ease-out;">
      <h2 style="font-size: 16px; font-weight: 800; color: rgb(45, 45, 45); margin: 0px 0px 6px; display: flex; align-items: center; gap: 6px;">📱 나의 콘텐츠</h2>
      <div style="margin-bottom: 16px;">
        <p style="font-size: 11px; color: rgb(170, 170, 170); margin: 0px 0px 8px;">4월 키워드</p>
        <div style="background: #EFE3EC; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #B48EAD; margin-right: 8px; font-size: 12px;">01</span>5키워드 콘텐츠화</div>
        <div style="background: #EFE3EC; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #B48EAD; margin-right: 8px; font-size: 12px;">02</span>인스타 새 방향 시작</div>
        <div style="background: #EFE3EC; color: rgb(65, 65, 65); padding: 10px 14px; border-radius: 8px; margin-bottom: 6px; font-size: 13px; font-weight: 600; display: flex; align-items: center;"><span style="color: #B48EAD; margin-right: 8px; font-size: 12px;">03</span>키키블 연결하기</div>
      </div>
      <div>
        <p style="font-size: 11px; color: rgb(136, 136, 136); margin: 0px 0px 8px; display: flex; align-items: center; gap: 4px;"><span style="width: 4px; height: 12px; background: #B48EAD; display: inline-block;"></span>추천 콘텐츠</p>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #B48EAD; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">4월 키워드 설정 공개</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #B48EAD; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">키키블 3년 운영자가 인스타 새로 시작하는 이유</span></div>
        <div style="font-size: 13px; color: rgb(85, 85, 85); padding: 4px 0; display: flex; align-items: flex-start; gap: 6px;"><div style="background: #B48EAD; color: white; width: 16px; height: 16px; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 10px; margin-top: 2px; flex-shrink: 0;">📰</div><span style="line-height: 1.4;">이 계정 어떻게 바뀌는지 지켜봐줘</span></div>
      </div>
    </div>

    <!-- Default Calendar List -->
    <div id="layer-default" style="background: white; border-radius: 20px; padding: 20px; box-shadow: rgba(0, 0, 0, 0.06) 0px 4px 20px;">
      <h3 style="font-size: 14px; font-weight: 800; color: rgb(45, 45, 45); margin: 0px 0px 4px;">🗓️ 4월 콘텐츠 캘린더</h3>
      <p style="font-size: 11px; color: rgb(170, 170, 170); margin: 0px 0px 14px;">이번 달 올릴 것들</p>
      
      <div style="margin-bottom: 14px; cursor: pointer;" onclick="toggleCategory('family')">
        <div style="font-size: 11px; font-weight: 700; color: #F4845F; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #F4845F;"></div>🏠 가족관계 <span style="font-size: 9px; color: #aaa; margin-left: 4px; font-weight: normal;">(클릭하여 자세히 보기)</span>
        </div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #FDE8DF; margin-bottom: 4px; line-height: 1.5;">가족 취미 탐색 브이로그</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #FDE8DF; margin-bottom: 4px; line-height: 1.5;">우리 가족 휴식 루틴 공개</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #FDE8DF; margin-bottom: 4px; line-height: 1.5;">주말 가족 활동 기록</div>
      </div>
      
      <div style="margin-bottom: 14px; cursor: pointer;" onclick="toggleCategory('parenting')">
        <div style="font-size: 11px; font-weight: 700; color: #F7C59F; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #F7C59F;"></div>👶 육아 <span style="font-size: 9px; color: #aaa; margin-left: 4px; font-weight: normal;">(클릭하여 자세히 보기)</span>
        </div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #FEF3E8; margin-bottom: 4px; line-height: 1.5;">아이 영어 습관 D+1 기록</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #FEF3E8; margin-bottom: 4px; line-height: 1.5;">꽃놀이 가서 나눈 대화</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #FEF3E8; margin-bottom: 4px; line-height: 1.5;">초등 일기쓰기 어떻게 시작했나</div>
      </div>
      
      <div style="margin-bottom: 14px; cursor: pointer;" onclick="toggleCategory('finance')">
        <div style="font-size: 11px; font-weight: 700; color: #A8DADC; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #A8DADC;"></div>💰 가정경제 <span style="font-size: 9px; color: #aaa; margin-left: 4px; font-weight: normal;">(클릭하여 자세히 보기)</span>
        </div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #E4F4F5; margin-bottom: 4px; line-height: 1.5;">4월 식비 줄이기 도전 선언</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #E4F4F5; margin-bottom: 4px; line-height: 1.5;">아동수당으로 ISA 투자한 이유</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #E4F4F5; margin-bottom: 4px; line-height: 1.5;">월말 가정경제 결산</div>
      </div>
      
      <div style="margin-bottom: 14px; cursor: pointer;" onclick="toggleCategory('work')">
        <div style="font-size: 11px; font-weight: 700; color: #6A9AB0; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #6A9AB0;"></div>💼 나의 일 <span style="font-size: 9px; color: #aaa; margin-left: 4px; font-weight: normal;">(클릭하여 자세히 보기)</span>
        </div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #DFF0F6; margin-bottom: 4px; line-height: 1.5;">나의 강점은 뭘까 — 3년 돌아보기</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #DFF0F6; margin-bottom: 4px; line-height: 1.5;">키워드 컨설팅 상세페이지 만드는 과정</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #DFF0F6; margin-bottom: 4px; line-height: 1.5;">홈페이지 오픈 D-day</div>
      </div>
      
      <div style="margin-bottom: 14px; cursor: pointer;" onclick="toggleCategory('contents')">
        <div style="font-size: 11px; font-weight: 700; color: #B48EAD; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #B48EAD;"></div>📱 나의 콘텐츠 <span style="font-size: 9px; color: #aaa; margin-left: 4px; font-weight: normal;">(클릭하여 자세히 보기)</span>
        </div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #EFE3EC; margin-bottom: 4px; line-height: 1.5;">4월 키워드 설정 공개</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #EFE3EC; margin-bottom: 4px; line-height: 1.5;">키키블 3년 운영자가 인스타 새로 시작하는 이유</div>
        <div style="font-size: 12px; color: rgb(85, 85, 85); padding: 6px 10px; border-left: 2px solid #EFE3EC; margin-bottom: 4px; line-height: 1.5;">이 계정 어떻게 바뀌는지 지켜봐줘</div>
      </div>
      
      <div style="margin-top: 16px; padding: 12px; background: rgb(248, 244, 251); border-radius: 12px; font-size: 12px; color: rgb(180, 142, 173); font-weight: 600; text-align: center;">총 15개 콘텐츠 🔑 키키키, 할 수 있어요!</div>
    </div>
  </div>

  <style>
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  </style>

  <script>
    var currentActive = null;
    function toggleCategory(cat) {
      if (currentActive === cat) {
        currentActive = null;
      } else {
        currentActive = cat;
      }
      
      var layers = ['family', 'parenting', 'finance', 'work', 'contents'];
      var isAnyActive = currentActive !== null;
      
      // Update charts opacity
      layers.forEach(function(c) {
        var el = document.getElementById('pie-' + c);
        if (el) {
          if (isAnyActive && c !== currentActive) {
            el.style.opacity = '0.4';
          } else {
            el.style.opacity = '1';
          }
        }
        
        var layerEl = document.getElementById('layer-' + c);
        if (layerEl) {
          layerEl.style.display = (c === currentActive) ? 'block' : 'none';
        }
      });
      
      var defaultLayer = document.getElementById('layer-default');
      if (defaultLayer) {
        defaultLayer.style.display = 'block'; // 항상 보이도록 유지
      }
      
      var helperText = document.getElementById('helper-text');
      if (helperText) {
        helperText.style.visibility = isAnyActive ? 'hidden' : 'visible';
      }
    }
  </script>
</div>`;
