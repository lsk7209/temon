// 퀴즈 제목의 주제어로 안내 문구 묶음을 고른다.
// 안내 상자(AnswerEngineSection)와 비교 포인트 상자(LandingConversionSection)가 함께 쓴다.

export type TopicGroupId =
  | "digital"
  | "food"
  | "work"
  | "home"
  | "rest"
  | "relationship"
  | "shopping";

const TOPIC_GROUP_PATTERNS: Array<[TopicGroupId, RegExp]> = [
  ["digital", /(숏폼|폰|핸드폰|스마트폰|유튜브|카톡|백업|앱|sns|인스타|알림|게임|사진|디지털|메시지|저장공간|모바일|검색|배터리|ott)/],
  ["food", /(맛|음식|먹|요리|치킨|피자|라면|커피|카페|편의점|간식|햄버거|찌개|국물|조식|점심|케이크|디저트|빵|소스|찍어|쫄깃|짠맛|매운|단맛|혼밥|식사|배달|메뉴|과일|붕어빵|떡볶이|찜닭|플레이팅|주문|레시피|양념|김밥|계량|조리|밥상|식당|알레르기|부드러움|음료|야식|식품|고기|밀프렙|도시락|바삭|아삭|드레싱)/],
  ["work", /(회의|출근|퇴근|출퇴근|회사|직장|업무|지하철|버스|통근|멀티태스킹)/],
  ["home", /(청소|정리|침대|세탁|빨래|화장실|설거지|집안일|양말|옷|가방|포장지|샤워|수면|잠|아침|알람|피부|의자|거울|물 마시|문 닫)/],
  ["rest", /(러닝|달리기|겨울|새해|연말|상장|주말|취미|여행|산책|운동|휴식|충전|모임|책|영화관|노래방|오락|약속|분위기|하루 돌아보기)/],
  ["relationship", /(연애|이별|썸|연인|커플)/],
  ["shopping", /(할인|쇼핑|소비|투자|가격|구매|장보기|신상품|매장|브랜드|선물|시장|서비스)/],
];

export function getTopicGroupId(quizTitle: string): TopicGroupId | null {
  const lowerTitle = quizTitle.toLowerCase();
  const match = TOPIC_GROUP_PATTERNS.find(([, pattern]) => pattern.test(lowerTitle));
  return match ? match[0] : null;
}
