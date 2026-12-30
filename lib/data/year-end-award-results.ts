/**
 * 올해의 상장 테스트 결과 데이터 (16 MBTI 유형).
 * 한 해를 보낸 방식을 상장 이름으로 풀어낸 엔터테인먼트 콘텐츠.
 */

export interface YearEndAwardResult {
  mbti: string;
  /** 상장 이름 */
  name: string;
  /** 상장 문구처럼 쓴 한 줄 요약 */
  summary: string;
  traits: string[];
  /** 올해 이런 장면이 많았어요 */
  scenes: string[];
  /** 내년에 챙기면 좋은 것 */
  nextYear: string[];
  /** 조금 조심할 점 */
  caution: string[];
  /** 함께 축하하기 좋은 유형 */
  goodMatch: string[];
  /** 서로 속도를 맞추면 좋은 유형 */
  differentPace: string[];
  ogTitle: string;
}

export const YEAR_END_AWARD_RESULTS: Record<string, YearEndAwardResult> = {
  ISTJ: {
    mbti: "ISTJ",
    name: "개근 성실상",
    summary: "위 사람은 한 해 동안 정한 일을 빠짐없이 해내어 이 상장을 드립니다",
    traits: ["꾸준함", "약속 지키기", "조용한 책임감"],
    scenes: ["매일 같은 시간에 같은 루틴을 지켜 낸 날들", "남들이 미룬 일을 묵묵히 끝내 둔 순간"],
    nextYear: ["잘 지킨 습관 하나는 그대로 두고 새 습관 하나만 더하기", "계획에 없던 하루를 일부러 한 번 만들어 보기"],
    caution: ["루틴이 깨진 날 스스로를 너무 몰아붙이지 않기"],
    goodMatch: ["ESTJ"],
    differentPace: ["ENFP"],
    ogTitle: "ISTJ 개근 성실상",
  },
  ISFJ: {
    mbti: "ISFJ",
    name: "보이지 않는 살림상",
    summary: "위 사람은 주변 사람들의 하루를 조용히 챙겨 이 상장을 드립니다",
    traits: ["세심한 배려", "기억력", "든든함"],
    scenes: ["친구 생일과 가족 일정을 먼저 챙긴 날", "누가 말하지 않아도 빈자리를 채운 순간"],
    nextYear: ["나를 챙기는 일정을 달력에 먼저 적기", "고마운 마음을 받는 연습도 해 보기"],
    caution: ["부탁을 다 들어주다 내 시간이 사라지지 않게 하기"],
    goodMatch: ["ESFJ"],
    differentPace: ["ENTP"],
    ogTitle: "ISFJ 보이지 않는 살림상",
  },
  INFJ: {
    mbti: "INFJ",
    name: "마음 통역상",
    summary: "위 사람은 말로 하지 못한 마음까지 알아채 주어 이 상장을 드립니다",
    traits: ["깊은 공감", "통찰", "조용한 신념"],
    scenes: ["친구의 짧은 답장에서 속마음을 먼저 알아챈 날", "혼자 오래 생각한 끝에 중요한 결정을 내린 순간"],
    nextYear: ["생각만 하던 계획 하나를 작게라도 시작하기", "내 마음도 누군가에게 먼저 말해 보기"],
    caution: ["남의 감정까지 대신 짊어지지 않기"],
    goodMatch: ["ENFP"],
    differentPace: ["ESTP"],
    ogTitle: "INFJ 마음 통역상",
  },
  INTJ: {
    mbti: "INTJ",
    name: "장기 전략상",
    summary: "위 사람은 멀리 보고 한 해를 설계해 이 상장을 드립니다",
    traits: ["큰 그림", "독립성", "효율"],
    scenes: ["남들보다 한발 먼저 내년 계획을 세워 둔 날", "복잡한 문제를 혼자 끝까지 풀어낸 순간"],
    nextYear: ["계획에 쉬는 칸도 일부러 넣어 두기", "결과뿐 아니라 과정도 주변과 나눠 보기"],
    caution: ["모든 걸 혼자 하려다 지치지 않기"],
    goodMatch: ["ENTP"],
    differentPace: ["ESFP"],
    ogTitle: "INTJ 장기 전략상",
  },
  ISTP: {
    mbti: "ISTP",
    name: "조용한 해결사상",
    summary: "위 사람은 말보다 손으로 문제를 풀어 이 상장을 드립니다",
    traits: ["침착함", "손재주", "실용성"],
    scenes: ["고장 난 물건을 직접 고쳐 낸 날", "다들 당황할 때 담담하게 방법을 찾은 순간"],
    nextYear: ["새로 배워 보고 싶은 기술 하나 정하기", "도와준 일을 가끔은 말로도 알려 주기"],
    caution: ["힘든 일도 혼자 넘기지 말고 한 번은 털어놓기"],
    goodMatch: ["ESTP"],
    differentPace: ["ENFJ"],
    ogTitle: "ISTP 조용한 해결사상",
  },
  ISFP: {
    mbti: "ISFP",
    name: "일상 감성상",
    summary: "위 사람은 평범한 하루에서 예쁜 순간을 찾아내 이 상장을 드립니다",
    traits: ["감성", "취향", "부드러움"],
    scenes: ["퇴근길 하늘을 찍으려고 걸음을 멈춘 날", "좋아하는 물건으로 방 한쪽을 꾸민 순간"],
    nextYear: ["올해 찍은 사진으로 작은 앨범 만들기", "좋아하는 것을 한 사람에게라도 소개하기"],
    caution: ["하고 싶은 말을 너무 오래 삼키지 않기"],
    goodMatch: ["ESFP"],
    differentPace: ["ENTJ"],
    ogTitle: "ISFP 일상 감성상",
  },
  INFP: {
    mbti: "INFP",
    name: "꿈 지킴이상",
    summary: "위 사람은 바쁜 한 해에도 마음속 꿈을 놓지 않아 이 상장을 드립니다",
    traits: ["상상력", "진심", "따뜻함"],
    scenes: ["밤늦게 혼자 하고 싶은 일을 끄적인 날", "작은 친절에 오래 마음이 따뜻했던 순간"],
    nextYear: ["꿈에 닿는 아주 작은 첫걸음 하나 정하기", "나를 칭찬하는 문장을 한 달에 한 번 적기"],
    caution: ["잘하지 못한 일로 스스로를 깎아내리지 않기"],
    goodMatch: ["ENFJ"],
    differentPace: ["ESTJ"],
    ogTitle: "INFP 꿈 지킴이상",
  },
  INTP: {
    mbti: "INTP",
    name: "호기심 연구상",
    summary: "위 사람은 궁금한 것을 끝까지 파고들어 이 상장을 드립니다",
    traits: ["탐구심", "논리", "자유로운 생각"],
    scenes: ["궁금한 주제를 찾아보다 새벽이 된 날", "남들은 지나친 문제의 원리를 찾아낸 순간"],
    nextYear: ["파고든 내용을 짧게라도 기록으로 남기기", "생각한 아이디어 하나를 실제로 만들어 보기"],
    caution: ["생각만 하다 마감을 놓치지 않기"],
    goodMatch: ["ENTJ"],
    differentPace: ["ESFJ"],
    ogTitle: "INTP 호기심 연구상",
  },
  ESTP: {
    mbti: "ESTP",
    name: "즉시 실행상",
    summary: "위 사람은 고민할 시간에 먼저 움직여 이 상장을 드립니다",
    traits: ["행동력", "순발력", "현장감"],
    scenes: ["갑자기 떠난 여행이 최고의 추억이 된 날", "막힌 상황을 바로 뚫어 낸 순간"],
    nextYear: ["재미있던 경험 하나를 꾸준한 취미로 키우기", "큰 결정 전에 하룻밤만 묵혀 보기"],
    caution: ["너무 빨리 달려서 놓친 사람은 없는지 돌아보기"],
    goodMatch: ["ISTP"],
    differentPace: ["INFJ"],
    ogTitle: "ESTP 즉시 실행상",
  },
  ESFP: {
    mbti: "ESFP",
    name: "분위기 메이커상",
    summary: "위 사람은 가는 곳마다 웃음을 만들어 이 상장을 드립니다",
    traits: ["밝은 에너지", "사교성", "현재를 즐기기"],
    scenes: ["조용하던 모임을 단숨에 살려 낸 날", "친구의 생일을 누구보다 크게 축하한 순간"],
    nextYear: ["즐거웠던 순간을 사진과 한 줄로 기록하기", "혼자만의 충전 시간도 일정에 넣기"],
    caution: ["모두를 챙기느라 내 피로를 모른 척하지 않기"],
    goodMatch: ["ISFP"],
    differentPace: ["INTJ"],
    ogTitle: "ESFP 분위기 메이커상",
  },
  ENFP: {
    mbti: "ENFP",
    name: "새로운 시도상",
    summary: "위 사람은 한 해 동안 가장 많은 처음을 경험해 이 상장을 드립니다",
    traits: ["열정", "아이디어", "친화력"],
    scenes: ["처음 가 본 곳에서 새 친구를 사귄 날", "갑자기 떠오른 아이디어로 일을 벌인 순간"],
    nextYear: ["벌여 둔 일 가운데 하나를 끝까지 가져가 보기", "좋았던 시도를 한 번 더 이어 가기"],
    caution: ["관심이 옮겨 가기 전에 약속한 일은 마무리하기"],
    goodMatch: ["INFJ"],
    differentPace: ["ISTJ"],
    ogTitle: "ENFP 새로운 시도상",
  },
  ENTP: {
    mbti: "ENTP",
    name: "아이디어 발전소상",
    summary: "위 사람은 모두가 막혔을 때 새 길을 제안해 이 상장을 드립니다",
    traits: ["재치", "도전", "말솜씨"],
    scenes: ["회의에서 엉뚱한 제안이 정답이 된 날", "친구와 밤새 토론하며 웃은 순간"],
    nextYear: ["가장 좋았던 아이디어 하나를 실제로 실행하기", "반대 의견을 끝까지 들어 보는 연습 하기"],
    caution: ["농담이 상대에게 어떻게 닿았는지 한 번 더 살피기"],
    goodMatch: ["INTJ"],
    differentPace: ["ISFJ"],
    ogTitle: "ENTP 아이디어 발전소상",
  },
  ESTJ: {
    mbti: "ESTJ",
    name: "든든한 진행상",
    summary: "위 사람은 일과 모임을 앞장서 이끌어 이 상장을 드립니다",
    traits: ["추진력", "정리력", "책임감"],
    scenes: ["흩어진 일정을 한 번에 정리해 낸 날", "모두가 미루던 일을 마감 전에 끝낸 순간"],
    nextYear: ["내가 맡은 일 하나는 다른 사람에게 맡겨 보기", "결과보다 함께한 사람에게 먼저 고마움 전하기"],
    caution: ["내 기준을 모두에게 똑같이 바라지 않기"],
    goodMatch: ["ISTJ"],
    differentPace: ["INFP"],
    ogTitle: "ESTJ 든든한 진행상",
  },
  ESFJ: {
    mbti: "ESFJ",
    name: "다정한 연결상",
    summary: "위 사람은 사람과 사람을 이어 주어 이 상장을 드립니다",
    traits: ["다정함", "챙김", "모임 주선"],
    scenes: ["오랜만에 친구들을 한자리에 모은 날", "새로 온 사람이 어색하지 않게 챙긴 순간"],
    nextYear: ["나를 위한 모임도 하나 만들어 보기", "거절해도 괜찮다는 걸 스스로에게 허락하기"],
    caution: ["모두의 기분을 맞추다 내 마음을 놓치지 않기"],
    goodMatch: ["ISFJ"],
    differentPace: ["INTP"],
    ogTitle: "ESFJ 다정한 연결상",
  },
  ENFJ: {
    mbti: "ENFJ",
    name: "응원 단장상",
    summary: "위 사람은 주변 사람의 성장을 진심으로 응원해 이 상장을 드립니다",
    traits: ["리더십", "격려", "따뜻한 말"],
    scenes: ["망설이던 친구의 등을 밀어 준 날", "팀이 지쳤을 때 분위기를 다시 세운 순간"],
    nextYear: ["내 목표도 남의 목표만큼 응원하기", "도움을 요청하는 연습 해 보기"],
    caution: ["모두를 끌어안으려다 혼자 지치지 않기"],
    goodMatch: ["INFP"],
    differentPace: ["ISTP"],
    ogTitle: "ENFJ 응원 단장상",
  },
  ENTJ: {
    mbti: "ENTJ",
    name: "목표 돌파상",
    summary: "위 사람은 세운 목표를 끝내 이루어 이 상장을 드립니다",
    traits: ["결단력", "목표 지향", "통솔력"],
    scenes: ["어려운 목표를 기한 안에 해낸 날", "흔들리는 팀을 정리해 다시 움직인 순간"],
    nextYear: ["목표 사이사이에 쉬는 주간 넣기", "함께 달린 사람들의 이야기를 먼저 들어 보기"],
    caution: ["속도가 다른 사람을 재촉하지 않기"],
    goodMatch: ["INTP"],
    differentPace: ["ISFP"],
    ogTitle: "ENTJ 목표 돌파상",
  },
};
