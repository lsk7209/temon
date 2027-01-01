// 한국어 주제 조사(은/는)를 앞말의 받침에 맞춰 붙인다.
// 퀴즈 제목·결과 이름 뒤에 고정으로 "는"/"은"을 붙이면
// "탐험가은", "…알아볼까요?는"처럼 어색한 문장이 생긴다.

function hasFinalConsonant(char: string): boolean | null {
  const code = char.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return null;
  return (code - 0xac00) % 28 !== 0;
}

/** 제목 끝의 물음·느낌표 꼬리를 정리한다. "과제 시작 방식: 당신의 성향은?" → "과제 시작 방식" */
export function subjectLabel(text: string): string {
  // "완벽주의 테스트 | 나의 완벽주의 성향 알아보기" → "완벽주의 테스트"
  const trimmed = text.split(/\s+\|\s+/)[0].trim();
  if (!/[?!]$/.test(trimmed)) return trimmed;
  const head = trimmed.split(/\s*[:|]\s*/)[0]?.trim();
  return head && head !== trimmed ? head : "이 테스트";
}

/** 앞말에 맞는 은/는을 붙인다. 받침을 알 수 없는 글자(영문·숫자)는 "는"을 쓴다. */
export function withTopic(text: string): string {
  const label = subjectLabel(text);
  const last = label.replace(/[\s"'’”)\]]+$/, "").slice(-1);
  return `${label}${hasFinalConsonant(last) ? "은" : "는"}`;
}

// 퀴즈 제목의 주제어로 안내 문구 묶음을 고른다.
// 안내 상자, 비교 포인트 상자, 자주 묻는 질문이 함께 쓴다.
export type TopicGroupId =
  | "style"
  | "habit"
  | "pet"
  | "social"
  | "study"
  | "media"
  | "travel"
  | "wellness"
  | "mind"
  | "digital"
  | "food"
  | "work"
  | "home"
  | "rest"
  | "relationship"
  | "shopping";

const TOPIC_GROUP_PATTERNS: Array<[TopicGroupId, RegExp]> = [
  ["relationship", /(연애|이별|썸|연인|커플)/],
  ["pet", /(반려|강아지|고양이|동물병원|리드줄|짖음|빗질|사료|펫보험)/],
  ["study", /(영어 단어|외국어 회화|평생교육|스터디|자기계발서|숙제 도움|배움 키트|그림 참고자료|아이와 함께 읽기|오디오북|기억력|단편|에세이|완독|서점|영어 일기|토익|코딩 입문|실습|형광펜|포트폴리오|원데이 클래스|면접|발음|자격증|학원|선생님 면담|밑줄|재독|필사|악기|토론|장학금|그림 그리|복습|듣기 훈련|시간표|기술 연습|독서|도서관|공부|강의|과제|수업|강좌|시험|학습|교수|검정고시|필기|과외|글쓰기|암기|개념 지도)/],
  ["digital", /(위젯|클립보드|채팅방 보관|팀 채팅|블루투스|나중에 보기|지도 장소 저장|배경화면|스크린샷|위치 공유|자료 저장|피드 업로드|찜한 콘텐츠|다크모드|단축키|브라우저|자동완성|파일 이름|음성메모|웹툰|아이 화면|메모 태그|릴스|북마크|이모지|파일 공유|야간 모드|와이파이|디바이스|스크린타임|이메일|음성 메모|문의 게시판|비밀번호|폴더|캘린더|온라인|문서|숏폼|ai|프롬프트|dm|qr|드라이브|기기|업데이트|폰|핸드폰|스마트폰|유튜브|카톡|백업|앱|sns|인스타|알림|게임|사진|디지털|메시지|저장공간|모바일|검색|배터리|ott)/],
  ["media", /(몰아보기|시리즈 마무리|엔딩 해석|자막|주간 방영|하루 한 화|팟캐스트|팬덤|신보|라이브 스트림|회차 건너뛰|전시 관람|연주곡|장르 탐색|캐릭터 몰입|오디오 가이드|더빙|음원|추억의 곡|콘서트|다큐|라디오|브이로그|재시청|시집|소설|음악|노래|플레이리스트|곡 추천|lp|가사|영상|tv|공연|극장|영화|정주행|스포일러|별점|커버|앨범|재생)/],
  ["social", /(사촌|형제 중재|후배 챙김|엘리베이터 잡담|이름 기억|작은 부탁|생일 챙김|조문|손님맞이|농담|이웃 스몰토크|옛 동창|시댁|좋은 소식 공유|추억 공유|동아리|설렘 표현|유행어|만우절|핼러윈|공공장소 매너|별명|이름 부르|생일 축하|비밀 공유|어색한 침묵|첫인상|현관문 잡아|보행자 양보|층간소음|동창회|결혼식|어버이날|아이 생일|초대 응답|친해지는|호의|비밀 지키|조언 요청|엘리베이터 매너|봉사|생일 연락|단톡방|관계 거리|친구|인사|만남|칭찬|사과|말투|대화|신뢰|동호회|가족|답장|안부|모임 약속|선물 답례)/],
  ["food", /(밥 비율|단백질|얼음컵|향신료|차 한 잔|포장 빈도|베이킹|식단 미리|보관용기|팥죽|송편|샐러드|차 끓이|식이섬유|접시 배치|잔반|뷔페|빙수|토핑|차례상|맛|음식|먹|요리|치킨|피자|라면|커피|카페|편의점|간식|햄버거|찌개|국물|조식|점심|케이크|디저트|빵|소스|찍어|쫄깃|짠맛|매운|단맛|혼밥|식사|배달|메뉴|과일|붕어빵|떡볶이|찜닭|플레이팅|주문|레시피|양념|김밥|계량|조리|밥상|식당|알레르기|부드러움|음료|야식|식품|고기|밀프렙|도시락|바삭|아삭|드레싱)/],
  ["work", /(보고서|사내 행사|재택근무|인수인계|출장|월간 일정표|미팅|화이트보드|아이디어 공유|제2의 직업|일정 겹침|체크리스트 사용|마감|신입 멘토|사무용품|회식|프로젝트 시작|비즈니스 캐주얼|발표|연차|휴가 신청|자기소개서|사무실|일정 변경 통보|다음 주 계획|하루 우선순위|주간 회고|주간 보고|야근|워크숍|선배|동료|피드백|일정 블록|비교표|회의|결재|급한 요청|출근|퇴근|출퇴근|회사|직장|업무|지하철|버스|통근|멀티태스킹)/],
  ["travel", /(항공권|동승자|연비|황색 신호|피크닉|일기예보|일찍 나서|붐비는 곳|새 장소|길 잃|날씨별 짐|비자|블랙박스|차선 변경|지도 동선|캠핑|등산|페스티벌|공공장소 자리|꽃구경|수하물|여권|좌석 업그레이드|호텔|주차|세차|뒷좌석|야외 벤치|지도 사전|길 묻|시차|일출|여름 바다|테마파크|지도 경로|정체 대응|짐 무게|와이퍼|타이어|정비소|차량|미술관|단풍|환전|박물관|명소|캐리어|짐 싸|현지 sim|창가와 통로|택시|주유|엔진 예열|동행|여행|공항|투어|게스트하우스|기념품|숙소|걷기|걷는|귀가|교통|운전|고속도로|경적|외출|우산|텀블러|출발|도착|지도에)/],
  ["home", /(쓰레기봉투|생활용품 재고|물품 폐기|커튼|집 소음|식물 돌봄|공유공간|문단속|액자|수납 박스|정수기|집 향기|모기|장마|소음 민원|주거 다운사이징|담요|디퓨저|러그|수납장|침구|택배 상자|휴지통|크리스마스 트리|드라이클리닝|머그컵|서랍|식탁|실내 온도|향초|화분|우편물|분리수거|베란다|신발장|인테리어|조명|컵 세척|정원|계절 소품|추억 상자|찍힘 수리|청소|가구|가습기|가전|건조대|거실|냉장고|공구|정리|침대|세탁|빨래|화장실|설거지|집안일|양말|옷|가방|포장지|샤워|수면|잠|아침|알람|피부|의자|거울|물 마시|문 닫)/],
  ["wellness", /(테니스|약 복용|립밤|두통|발 마사지|어깨 회전|치과|턱걸이|훈련 기준|소화 불량|스쿼트|배드민턴|자세 확인|단식|목욕|안과|영양제|프로틴|홈트|벤치프레스|아쿠아|자전거|술 줄이|컨디션|햇빛|따뜻한 물|바깥 공기|비타민|치아|체중|심박|마스크|미세먼지|발열|예방접종|자외선|손목|몸의 신호|폭염|더위|회복일|쉬어야|수영|클라이밍|농구|댄스|건강|거북목|스트레칭|명상|호흡|pt|요가|헬스|그라운딩)/],
  ["mind", /(두려움|민망함|부러움|우울한 날|화났을 때|결정 피로|선택 피로|주의력|휴가 후유증|동기 저하|부담 신호|스스로에게 따뜻한|에너지 낮은|자기 점검|혼잣말|분노|질투|화 신호|안도감|미루기|완벽주의|작은 성취|새 환경 적응|비판|외면|생각 과열|혼자 리셋|루틴 끊긴|화 식히|화해|후회|자기 수용|위안|외로운|안 좋은 소식|뿌듯함|자랑|감정|갈등|걱정|불안|감사|기분|거절|그리움|스트레스|마음|고마움|실망|위로|자존감)/],
  ["habit", /(달력|루틴 재시작|루틴 최소|메모 한 줄|목표 문장|보상 설정|습관 기록|시각화|월간 테마|일기|일정 변경|일정 빈칸|에너지 배분|빈 시간|쉼 타이밍|개인 시간|대안 준비)/],
  ["rest", /(다꾸|도예|혼자만의 시간|혼자 쉬는|비 오는 날 보내|굿즈|다이어리 꾸미|색칠|수집품|쉬는 날 계획|자유 시간|연휴 리셋|컬렉션|퍼즐|창작 막힘|눈 오는 날|봄맞이|가을 감성|정월대보름|공예|만들기|손작업|스티커|자수|러닝|달리기|겨울|새해|연말|상장|주말|취미|여행|산책|운동|휴식|충전|모임|책|영화관|노래방|오락|약속|분위기|하루 돌아보기)/],
  ["shopping", /(대출|무이자|멤버십|비상금|빈티지|샘플 먼저|신용점수|정기예금|은퇴 계획|지금 살지|프리미엄 옵션|친환경 표시|라벨 확인|봄 신상|잔돈|무료 샘플|보증서|보험 점검|새 카드|연금|재무 상담|카드와 현금|큰돈|팝업스토어|사이즈 비교|무료체험|광고 본|예산|적금|용돈|주담대|환불|영수증|시연 체험|제품 색상|무료배송|반품|배송|후기|포인트|한정판|사치|보험 약관|저축|자산|주식|채권|펀드|지출|세일|사은품|한정 수량|언박싱|중고거래|배당|통장|부동산|펫보험|장바구니|리뷰|할인|구독|결제|공과금|etf|가상자산|금융|기부|쇼핑|소비|투자|가격|구매|장보기|신상품|매장|브랜드|선물|시장|서비스)/],
  ["style", /(주얼리|모자|스카프|시계 선택|악세서리|정장|코트|향수|색상 고르|기본 색|셀카)/],
];

export function getTopicGroupId(quizTitle: string): TopicGroupId | null {
  const lowerTitle = quizTitle.toLowerCase();
  const match = TOPIC_GROUP_PATTERNS.find(([, pattern]) => pattern.test(lowerTitle));
  return match ? match[0] : null;
}

const GROUP_FAQ: Record<TopicGroupId, { question: string; answer: string }> = {
  style: {
    question: "결과대로 옷이나 소품을 골라야 하나요?",
    answer:
      "아니요. 평소 고르는 방식을 가볍게 돌아보는 테스트라서 정답은 없어요. 결과에 나온 기준 하나를 다음에 고를 때 참고해 보는 정도면 충분해요.",
  },
  habit: {
    question: "계획을 잘 못 지키는 사람도 해 볼 만한가요?",
    answer:
      "네. 잘하고 못하고를 가리는 테스트가 아니라 나에게 맞는 계획과 기록 방식을 찾아보는 테스트예요. 결과에서 작은 방법 하나만 골라 시작해 보세요.",
  },
  pet: {
    question: "반려동물의 성격이나 건강을 알려 주는 테스트인가요?",
    answer:
      "아니요. 반려동물과 함께하는 생활에서 나의 습관과 취향을 가볍게 돌아보는 테스트예요. 반려동물의 건강이나 행동이 걱정된다면 동물병원이나 전문가와 상담해 주세요.",
  },
  social: {
    question: "친구나 가족과의 관계를 판단하는 데 써도 되나요?",
    answer:
      "재미로 보는 결과라서 관계를 판단하는 기준으로 쓰기에는 맞지 않아요. 서로 연락하고 표현하는 방식이 다르다는 걸 이야기해 보는 계기로 활용해 보세요.",
  },
  study: {
    question: "공부 방법을 바꾸는 데 참고해도 되나요?",
    answer:
      "결과에 나온 습관 하나를 골라 일주일쯤 시도해 보는 정도로 참고해 보세요. 성적이나 학습 능력을 판단하는 테스트는 아니에요.",
  },
  media: {
    question: "음악이나 영상 취향이 성격과 정말 관련이 있나요?",
    answer:
      "취향 자체보다 고르고 즐기는 방식에 평소의 선택 습관이 드러날 수 있어요. 다만 재미로 보는 결과라서 성격을 확정하지는 않아요.",
  },
  travel: {
    question: "여행이나 외출 계획을 세울 때 참고해도 되나요?",
    answer:
      "함께 가는 사람과 결과를 비교해 보면 일정이나 이동 방식을 맞출 때 이야기를 꺼내기 쉬워요. 날씨와 교통 같은 실제 조건을 먼저 확인해 주세요.",
  },
  wellness: {
    question: "건강 상태를 알려 주는 테스트인가요?",
    answer:
      "아니요. 건강 관리 습관을 재미로 살펴보는 테스트예요. 몸 상태가 걱정된다면 결과보다 전문가의 진료와 상담을 따라 주세요.",
  },
  mind: {
    question: "마음 상태를 진단하는 테스트인가요?",
    answer:
      "아니요. 감정을 다루는 평소 습관을 가볍게 돌아보는 테스트예요. 힘든 마음이 오래간다면 가까운 사람이나 전문 상담 기관의 도움을 받아 보세요.",
  },
  digital: {
    question: "결과를 보고 스마트폰 사용 습관을 바꿀 수 있나요?",
    answer:
      "결과에 나온 습관 가운데 하나만 골라 알림이나 화면 시간 설정을 바꿔 보세요. 한 번에 많이 바꾸기보다 일주일 정도 지켜보는 편이 오래가요.",
  },
  food: {
    question: "식단이나 건강 조언으로 봐도 되나요?",
    answer:
      "아니요. 음식을 고르는 취향과 습관을 재미로 살펴보는 테스트예요. 알레르기나 식단 관리가 필요하다면 전문가의 안내를 따라 주세요.",
  },
  work: {
    question: "직장 평가나 채용에 참고해도 되나요?",
    answer:
      "권하지 않아요. 일하는 날의 장면을 재미로 묶은 테스트라서 능력이나 적합성을 판단하는 데 쓰기에는 맞지 않아요. 동료와 대화를 시작하는 소재로 쓰는 편이 좋아요.",
  },
  home: {
    question: "생활 습관을 바꾸는 데 도움이 되나요?",
    answer:
      "결과에 나온 습관 하나를 골라 작게 바꿔 보는 데는 도움이 될 수 있어요. 함께 사는 사람과 결과를 나누면 집안일을 나누는 이야기도 꺼내기 쉬워요.",
  },
  rest: {
    question: "혼자 하는 쪽 결과가 나오면 사교적이지 않다는 뜻인가요?",
    answer:
      "아니요. 쉬거나 즐길 때 에너지를 채우는 방식이 다를 뿐이에요. 상황에 따라 혼자 하고 싶은 날도, 사람들과 어울리고 싶은 날도 있는 게 자연스러워요.",
  },
  relationship: {
    question: "연애 궁합을 판단하는 데 써도 되나요?",
    answer:
      "재미로 보는 결과라서 관계를 판단하는 기준으로 쓰기에는 맞지 않아요. 서로의 반응 방식을 이야기해 보는 계기로 활용하는 편이 좋아요.",
  },
  shopping: {
    question: "소비 습관을 진단받은 것으로 봐도 되나요?",
    answer:
      "아니요. 물건을 고르는 순간의 취향을 재미로 살펴보는 테스트예요. 다음 장보기 전에 결과의 기준 하나를 떠올려 보는 정도로 활용해 보세요.",
  },
};

function getGroupFAQ(quizTitle: string): { question: string; answer: string } {
  const groupId = getTopicGroupId(quizTitle);
  if (groupId) return GROUP_FAQ[groupId];
  return {
    question: "왜 이런 테스트 결과를 많이 공유하나요?",
    answer:
      "짧고 빠르게 끝나고, 비교하기 쉽고, 나를 잘 아는 사람과 이야기 나누기 좋아서 공유 욕구가 높아요.",
  };
}

export function getTopicQuizFAQs(
  quizTitle: string,
): Array<{ question: string; answer: string }> {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("k-drama") || lowerTitle.includes("드라마")) {
    return [
      {
        question: `${withTopic(quizTitle)} 어떻게 결과를 결정하나요?`,
        answer:
          "긴장감·애정 표현·페이스 조절·사회적 주목 방식을 비교해 드라마 속 캐릭터 아키타입으로 연결해요. 팬덤 지식보다 실제 행동 패턴이 중요해요.",
      },
      {
        question: "이 테스트가 가장 유용한 분은 누구인가요?",
        answer:
          "캐릭터 기반 자기 분석을 즐기고, 실제 사회적 행동에 기반한 공유 가능한 결과를 원하는 분께 잘 맞아요.",
      },
      {
        question: "좋아하는 드라마 캐릭터처럼 답해야 하나요?",
        answer:
          "아니에요. 나 자신의 습관과 반응 방식으로 답할 때 결과가 더 정확해요. 캐릭터 투영은 오히려 정확도를 낮춰요.",
      },
      {
        question: "친구와 결과를 비교할 수 있나요?",
        answer:
          "네. 드라마 스타일 테스트는 결과 레이블이 직관적이어서 그룹 내 비교 콘텐츠로 활용하기 좋아요.",
      },
    ];
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("아이돌") ||
    lowerTitle.includes("k-pop")
  ) {
    return [
      {
        question: `${withTopic(quizTitle)} 실제로 무엇을 측정하나요?`,
        answer:
          "그룹 안에서 에너지가 자연스럽게 향하는 방향을 측정해요: 리더십·표현력·감성 톤·모멘텀·조율 능력. 팬덤 문화에 익숙하지 않아도 결과가 유용한 이유예요.",
      },
      {
        question: "K-pop 팬이 아니어도 재미있게 할 수 있나요?",
        answer:
          "네. 아이돌 프레임은 결과를 재미있게 하지만, 실제로는 그룹 역할 선호도와 사회적 에너지 패턴을 분석해요.",
      },
      {
        question: "가장 정확한 결과를 얻으려면 어떻게 해야 하나요?",
        answer:
          "팀·채팅방·사회적 상황에서의 실제 행동을 기반으로 답하세요. 원하는 역할이 아닌 현재 패턴으로 답할 때 결과가 일관성 있어요.",
      },
      {
        question: "아이돌 유형 결과를 왜 많이 공유하나요?",
        answer:
          "역할 레이블이 직관적이어서 비교하기 쉬워요. 결과를 보고 관련 테스트로 이어서 클릭하는 경우가 많아요.",
      },
    ];
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려")) {
    return [
      {
        question: `${quizTitle} 결과는 어떻게 읽어야 하나요?`,
        answer:
          "루틴·감수성·애착 방식·에너지 패턴을 동물 스타일 프로필로 번역한 거예요. 문자 그대로의 반려동물 매칭보다 패턴 자체에 주목하세요.",
      },
      {
        question: "이 결과가 라이프스타일 궁합을 반영하나요?",
        answer:
          "어느 정도는요. 질문들이 일상에서 선호하는 구조·상호작용·자극·회복 시간을 자연스럽게 드러내줘요.",
      },
      {
        question: "반려동물을 키우지 않아도 유용한가요?",
        answer:
          "네. 동물 메타포가 감정 패턴을 이해하고 설명하기 쉽게 만들어줘서, 반려동물 여부와 관계없이 많은 분들이 활용해요.",
      },
      {
        question: "결과 정확도를 높이려면 어떻게 해야 하나요?",
        answer:
          "보여주고 싶은 모습보다 실제 일상 리듬·스트레스 반응·사회적 에너지를 기준으로 답하세요. 그럼 결과가 더 안정적이에요.",
      },
    ];
  }

  if (lowerTitle.includes("ramen") || lowerTitle.includes("라면")) {
    return [
      {
        question: `${withTopic(quizTitle)} 왜 음식 선택을 활용하나요?`,
        answer:
          "익숙한 음식 선택이 습관·반복 패턴·컴포트존·실험 의지를 자연스럽게 드러내줘요. 빠르게 답하면서도 개인적인 결과를 얻을 수 있어요.",
      },
      {
        question: "이 결과가 단순히 입맛 취향인가요?",
        answer:
          "아니에요. 음식 테마는 시작점이고, 실제로는 루틴·호기심·편의성·결정 스타일을 반영해요.",
      },
      {
        question: "어떤 분들이 이 테스트를 가장 즐기나요?",
        answer:
          "가볍고 빠른 테스트를 원하는 분, 친구와 결과를 비교하고 싶은 분께 잘 맞아요.",
      },
      {
        question: "질문을 너무 깊이 생각해야 하나요?",
        answer:
          "아니에요. 직관적으로 빠르게 답하는 게 더 좋아요. 신중하게 편집된 자아보다 기본 성향 패턴을 잡아내는 테스트예요.",
      },
    ];
  }

  if (lowerTitle.includes("study") || lowerTitle.includes("공부")) {
    return [
      {
        question: `${quizTitle}에서 무엇을 알 수 있나요?`,
        answer:
          "집중 스타일이 구조형·반복형·몰입형·압박 반응형·유연형 중 어느 쪽에 가까운지 파악할 수 있어요. 실제 공부 계획에 활용하기 좋아요.",
      },
      {
        question: "시험 준비에도 유용한가요?",
        answer:
          "네. 복습 리듬·필기 방식·휴식 타이밍·마감 반응과 연결할 때 가장 유용해요.",
      },
      {
        question: "이 테스트를 얼마나 자주 다시 해보면 좋나요?",
        answer:
          "한 학기 후, 시험 기간, 큰 일정 변화 후에 다시 해보면 공부 행동이 어떻게 달라졌는지 확인할 수 있어요.",
      },
      {
        question: "결과 페이지를 가장 잘 활용하는 방법은 뭔가요?",
        answer:
          "실용적인 체크포인트로 사용하세요. 묘사된 패턴을 실제 루틴과 비교하고, 한 번에 다 바꾸려 하지 말고 한두 가지 습관부터 조정해보세요.",
      },
    ];
  }

  if (lowerTitle.includes("alarm") || lowerTitle.includes("기상")) {
    return [
      {
        question: `${quizTitle}에서 무엇을 알 수 있나요?`,
        answer:
          "기상 저항감·루틴 모멘텀·하루 첫 결정 방식을 알 수 있어요. 단순한 의지력보다 일상 시스템 전체를 보여주는 경우가 많아요.",
      },
      {
        question: "이 결과로 아침 루틴을 개선할 수 있나요?",
        answer:
          "네. 수면 타이밍·알람 행동·기상 후 첫 행동을 하나의 루프로 재설계하는 데 활용할 수 있어요.",
      },
      {
        question: "아침 테스트가 왜 공감이 잘 되나요?",
        answer:
          "알람 습관은 구체적이고 반복적이어서 빠르게 답할 수 있고, 결과에서 바로 자신의 모습을 발견하는 경우가 많아요.",
      },
      {
        question: "평일 기준으로 답해야 하나요, 주말 기준으로 답해야 하나요?",
        answer:
          "실제 생활에서 가장 자주 나타나는 패턴으로 답하세요. 평일과 주말 차이가 크다면 평일 기준이 더 실용적인 결과를 줘요.",
      },
    ];
  }

  return [
    {
      question: `${withTopic(quizTitle)} 어떻게 작동하나요?`,
      answer:
        "짧은 선택지에 직관적으로 답하면 돼요. 이상적인 모습보다 실제 행동 습관을 떠올리며 답할 때 평소의 나와 더 가까운 결과가 나와요.",
    },
    {
      question: "결과는 어떻게 읽으면 좋나요?",
      answer:
        "현재 나의 선호 패턴을 실용적으로 해석하는 도구로 활용하세요. 실제 일상 행동과 비교할 때 가장 유용해요.",
    },
    {
      question: "다시 하면 결과가 바뀔 수 있나요?",
      answer:
        "네. 상황·기분·타이밍에 따라 답이 달라질 수 있어요. 그 변화가 오히려 어떤 성향이 안정적이고 어떤 게 상황 의존적인지 보여줘요.",
    },
    getGroupFAQ(quizTitle),
  ];
}

export function getIntroSearchIntents(quizTitle: string): string[] {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("k-drama") || lowerTitle.includes("드라마")) {
    return [
      "Visitors searching for a drama role test usually want a result that feels character-like but still maps back to real-life conflict and romance behavior.",
      "This topic performs best when the landing copy explains why the quiz is more than fandom labeling and why the result can still feel accurate.",
      "Strong follow-up behavior comes from comparing the result with friends, partners, and favorite character archetypes.",
    ];
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("아이돌") ||
    lowerTitle.includes("k-pop")
  ) {
    return [
      "Searchers often want a fast answer to which role they naturally take inside a team, friend group, or performance-style dynamic.",
      "The strongest landing angle is role clarity: leader, mood maker, visual energy, planner, or emotional center.",
      "These visitors also convert well into adjacent entertainment quizzes when the result page includes obvious next-click options.",
    ];
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려")) {
    return [
      "Pet-style search traffic often wants a softer, more emotional self-reading that is easy to understand and share.",
      "The key intent is not literal pet ownership. It is using an animal metaphor to describe attachment, comfort, stimulation, and social energy.",
      "Completion improves when the landing page reassures visitors that quick answers still produce a useful personality-style result.",
    ];
  }

  if (lowerTitle.includes("ramen") || lowerTitle.includes("라면")) {
    return [
      "Food-topic visitors usually arrive for curiosity first, then stay if the page shows that taste choice connects to habit and decision style.",
      "This search intent responds well to simple, concrete copy that explains why a fun topic can still lead to a recognizable result.",
      "The strongest secondary action is clicking into other lifestyle quizzes after finishing the result page.",
    ];
  }

  if (lowerTitle.includes("study") || lowerTitle.includes("공부")) {
    return [
      "Study-style searchers want practical value. They are more likely to stay when the intro promises usable insight rather than abstract personality labels.",
      "The best intent match is showing how the result connects to concentration, revision, note-taking, and exam preparation.",
      "This audience is more likely to revisit if the result page suggests concrete habit changes instead of generic encouragement.",
    ];
  }

  if (lowerTitle.includes("alarm") || lowerTitle.includes("기상")) {
    return [
      "Morning-routine visitors usually want an explanation for why wake-up plans keep failing or feeling inconsistent.",
      "The highest intent match is framing the quiz as a routine-design tool instead of a simple lazy-versus-disciplined label.",
      "These visitors often engage more when the result page includes small next-step actions they can test immediately.",
    ];
  }

  return [
    `${quizTitle} works best for search visitors who want a short answer, a clear result, and a topic that feels familiar enough to start without friction.`,
    "The strongest intent match comes from explaining how the quiz translates a simple theme into a practical personality-style interpretation.",
    "Completion and sharing both improve when the landing page makes the time cost, result usefulness, and next-click path obvious.",
  ];
}

export function getTopicResultFAQs(
  quizTitle: string,
  resultName: string,
): Array<{ question: string; answer: string }> {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("drama") || lowerTitle.includes("드라마")) {
    return [
      {
        question: `${quizTitle}에서 ${resultName} 결과는 무슨 뜻인가요?`,
        answer: `${withTopic(resultName)} 갈등, 애정 표현, 모임 안에서 드러나는 역할 에너지를 요약한 결과입니다. 실제 인물 유형을 단정하기보다 반복되는 행동 패턴을 읽는 데 쓰는 해석입니다.`,
      },
      {
        question: "드라마형 결과가 왜 구체적으로 느껴지나요?",
        answer:
          "사회적 속도, 감정 표현, 선택 방식을 하나의 익숙한 캐릭터 흐름으로 묶기 때문에 자신의 반응과 비교하기 쉽습니다.",
      },
      {
        question: "이 결과 페이지는 어떻게 활용하면 좋나요?",
        answer:
          "연애, 친구 관계, 스트레스 상황에서 실제 반응이 결과 설명과 어떻게 맞는지 비교해 보세요. 그때 역할 이름이 단순한 재미를 넘어 실용적인 힌트가 됩니다.",
      },
    ];
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("아이돌") ||
    lowerTitle.includes("k-pop")
  ) {
    return [
      {
        question: `${quizTitle}에서 ${resultName} 결과는 어떤 의미인가요?`,
        answer: `${withTopic(resultName)} 그룹 안에서 자연스럽게 맡는 방향 제시, 에너지, 분위기 조율, 정리 역할을 보여주는 결과입니다.`,
      },
      {
        question: "이 결과는 재능보다 성격에 가까운가요?",
        answer:
          "퍼포먼스 능력보다 관계 안에서 움직이는 성향에 가깝습니다. 팀, 친구, 모임에서 어떤 방식으로 존재감을 만드는지 보는 결과입니다.",
      },
      {
        question: "결과를 가장 잘 활용하는 방법은 무엇인가요?",
        answer:
          "실제 팀 활동, 친구 관계, 모임에서의 내 행동과 비교해 보세요. 그렇게 읽을 때 결과명이 더 잘 이해되고 공유하기도 쉬워집니다.",
      },
    ];
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려동물")) {
    return [
      {
        question: `${quizTitle}의 ${resultName} 결과는 어떻게 읽어야 하나요?`,
        answer: `${withTopic(resultName)} 애착 방식, 편안함을 느끼는 조건, 자극 선호, 루틴 패턴을 동물 이미지로 요약한 결과입니다. 실제 동물과 맞춘다는 뜻보다 생활 패턴을 비유로 읽는 데 초점이 있습니다.`,
      },
      {
        question: "반려동물형 결과가 왜 잘 맞는 것처럼 느껴지나요?",
        answer:
          "동물 비유가 감정 표현, 예민함, 사회적 에너지 차이를 직관적으로 보여주기 때문에 자신의 성향과 비교하기 쉽습니다.",
      },
      {
        question: "일상에서는 이 결과를 어떻게 활용하면 되나요?",
        answer:
          "내가 필요로 하는 루틴, 사람과의 거리감, 회복 방식을 점검하는 힌트로 쓰면 좋습니다. 그러면 결과가 단순한 별명보다 유용해집니다.",
      },
    ];
  }

  if (
    lowerTitle.includes("ramen") ||
    lowerTitle.includes("라면") ||
    lowerTitle.includes("spice") ||
    lowerTitle.includes("food") ||
    lowerTitle.includes("매운맛") ||
    lowerTitle.includes("브랜드")
  ) {
    return [
      {
        question: `${quizTitle}에서 ${resultName} 결과는 무슨 뜻인가요?`,
        answer: `${withTopic(resultName)} 음식 선택에서 드러나는 반복적인 취향과 습관 신호를 성격식으로 풀어낸 결과입니다. 맛 자체보다 선택 기준을 보는 것이 핵심입니다.`,
      },
      {
        question: "음식 취향 테스트 결과가 왜 잘 맞게 느껴지나요?",
        answer:
          "음식 선택은 익숙하고 부담이 적어서 깊게 고민하지 않고 답하게 됩니다. 그래서 평소 선호와 결정 습관이 비교적 자연스럽게 드러납니다.",
      },
      {
        question: "결과를 본 뒤 무엇을 하면 좋나요?",
        answer:
          "평소 주문 습관, 익숙한 메뉴를 고르는 기준, 새로운 메뉴를 시도하는 정도와 비교해 보세요. 관련 테스트를 이어서 보면 같은 패턴이 다른 주제에서도 반복되는지 확인할 수 있습니다.",
      },
    ];
  }

  if (lowerTitle.includes("study") || lowerTitle.includes("공부")) {
    return [
      {
        question: `${quizTitle}에서 ${resultName} 결과는 어떤 학습 패턴인가요?`,
        answer: `${withTopic(resultName)} 구조화, 몰입, 유연성, 압박 대응처럼 답변에서 가장 강하게 드러난 학습 패턴을 요약한 결과입니다.`,
      },
      {
        question: "이 결과를 공부 방식 개선에 활용할 수 있나요?",
        answer:
          "가능합니다. 복습 리듬, 필기 방식, 쉬는 타이밍, 점검 전략 중 한두 가지를 실제로 바꿔 볼 때 가장 유용합니다.",
      },
      {
        question: "나중에 결과가 달라질 수 있나요?",
        answer:
          "학습 행동은 스트레스, 마감, 환경에 따라 달라질 수 있습니다. 결과 변화는 어떤 습관이 안정적인지, 어떤 습관이 상황 영향을 받는지 알려주는 정보가 됩니다.",
      },
    ];
  }

  if (
    lowerTitle.includes("alarm") ||
    lowerTitle.includes("알람") ||
    lowerTitle.includes("기상") ||
    lowerTitle.includes("phone") ||
    lowerTitle.includes("스마트폰") ||
    lowerTitle.includes("휴대폰") ||
    lowerTitle.includes("핸드폰")
  ) {
    return [
      {
        question: `${quizTitle}에서 ${resultName} 결과는 무슨 의미인가요?`,
        answer: `${withTopic(resultName)} 매일 반복되는 습관 루프 안에서 시작, 반응, 미루기, 회복 방식이 어떻게 나타나는지 보여주는 결과입니다.`,
      },
      {
        question: "이 결과를 바로 실행 가능한 팁으로 바꾸려면 어떻게 하나요?",
        answer:
          "결과 설명 중 시간이나 에너지를 가장 많이 쓰게 만드는 반복 행동 하나를 고르세요. 전체 루틴을 한 번에 바꾸기보다 그 행동부터 조정하는 편이 좋습니다.",
      },
      {
        question: "습관 기반 결과 페이지가 왜 유용한가요?",
        answer:
          "매일 하는 행동과 바로 비교할 수 있어서 해석을 신뢰하고 적용하기 쉽습니다. 그래서 재미뿐 아니라 작은 행동 수정에도 도움이 됩니다.",
      },
    ];
  }

  return [
    {
      question: `${quizTitle}에서 ${resultName} 결과는 무슨 뜻인가요?`,
      answer: `${withTopic(resultName)} 답변에서 가장 강하게 드러난 선호 패턴을 요약한 결과입니다. 고정된 정체성이라기보다 내 선택 기준을 읽는 실용적인 해석으로 보는 것이 좋습니다.`,
    },
    {
      question: "나중에 결과가 달라질 수 있나요?",
      answer:
        "가능합니다. 상황, 기분, 판단 기준이 바뀌면 결과도 달라질 수 있습니다. 그 변화는 내 패턴이 얼마나 안정적인지 확인하는 데 도움이 됩니다.",
    },
    {
      question: "이 결과 페이지는 어떻게 활용하면 좋나요?",
      answer:
        "강점, 놓치기 쉬운 부분, 반복 습관을 빠르게 점검하는 참고 자료로 활용하세요. 실제 행동과 비교할수록 결과 설명이 더 실용적으로 읽힙니다.",
    },
  ];
}

export function getTopicResultUseCases(
  quizTitle: string,
  resultName: string,
): string[] {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("drama") || lowerTitle.includes("드라마")) {
    return [
      `${resultName} 결과는 갈등, 연애, 모임 장면에서 내가 실제로 반복하는 행동과 비교할 때 가장 유용합니다.`,
      "역할 기반 결과는 친구와 비교하며 이야기하기 쉬워 공유용 콘텐츠로도 잘 맞습니다.",
      "다음 단계로는 연애, 관계, 엔터테인먼트 계열 테스트를 이어서 보면 흐름이 자연스럽습니다.",
    ];
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("아이돌") ||
    lowerTitle.includes("k-pop")
  ) {
    return [
      `${resultName} 결과는 팀, 단체 채팅, 빠르게 움직이는 사회적 상황에서의 내 행동과 비교하면 더 선명해집니다.`,
      "이 결과는 특정 스타 판타지보다 내가 맡는 그룹 내 역할을 설명할 때 더 설득력 있습니다.",
      "한 역할에 공감한 사용자는 다른 팝컬처·성향 테스트로 이어서 탐색하기 좋습니다.",
    ];
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려동물")) {
    return [
      `${resultName} 결과는 집에서의 리듬, 회복 방식, 사회적 에너지와 연결해 볼 때 가장 유용합니다.`,
      "동물 비유형 결과는 무거운 자기분석 없이 감정 패턴을 쉽게 알아차리게 해줍니다.",
      "습관, 음식, 관계 테스트에서도 같은 패턴이 반복되는지 확인해 보세요.",
    ];
  }

  if (
    lowerTitle.includes("ramen") ||
    lowerTitle.includes("라면") ||
    lowerTitle.includes("spice") ||
    lowerTitle.includes("food") ||
    lowerTitle.includes("매운맛") ||
    lowerTitle.includes("브랜드")
  ) {
    return [
      `${resultName} 결과는 익숙한 선택을 선호하는지, 새로운 조합을 시도하는지, 반복 주문 습관이 있는지 살펴볼 때 좋습니다.`,
      "음식 주제 결과는 실제 주문 행동과 바로 비교할 수 있어 체감도가 높습니다.",
      "다른 일상 테스트를 이어서 보면 같은 결정 스타일이 반복되는지 확인할 수 있습니다.",
    ];
  }

  if (lowerTitle.includes("study") || lowerTitle.includes("공부")) {
    return [
      `${resultName} 결과는 이번 주 공부 방식에서 바로 바꿀 수 있는 한 가지 행동으로 연결할 때 가장 유용합니다.`,
      "이상적인 계획보다 실제 시험 기간 행동과 비교하면 결과 해석이 더 정확해집니다.",
      "습관이나 생산성 테스트를 이어서 보면 같은 루틴 패턴이 반복되는지 확인할 수 있습니다.",
    ];
  }

  if (
    lowerTitle.includes("alarm") ||
    lowerTitle.includes("알람") ||
    lowerTitle.includes("기상") ||
    lowerTitle.includes("phone") ||
    lowerTitle.includes("스마트폰") ||
    lowerTitle.includes("휴대폰") ||
    lowerTitle.includes("핸드폰")
  ) {
    return [
      `${resultName} 결과는 매일 반복하는 실제 루틴 하나에 대입해 볼 때 가장 의미가 큽니다.`,
      "습관형 결과는 루틴 전체를 갈아엎기보다 작은 행동 하나를 조정할 때 실용적입니다.",
      "다른 루틴 테스트에서도 같은 패턴이 나오는지 확인해 보세요.",
    ];
  }

  return [
    `${resultName} 결과는 일시적인 기분보다 실제로 반복되는 행동과 비교할 때 가장 유용합니다.`,
    "결과 페이지의 핵심 가치는 하나의 선택 패턴이 여러 상황에서 어떻게 반복되는지 보여주는 데 있습니다.",
    "관련 테스트를 이어서 해보며 비슷한 선호가 다른 주제에서도 나타나는지 확인해 보세요.",
  ];
}
