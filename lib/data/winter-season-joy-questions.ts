/**
 * 겨울 제철 즐기기 테스트 질문 데이터.
 * 12문항, MBTI E/I · S/N · T/F · J/P 축 각 3문항.
 */

export type OptionTag = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface Question {
  id: number;
  text: string;
  options: { label: string; tag: OptionTag }[];
}

export const WINTER_SEASON_JOY_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "첫눈이 온다는 예보를 보면?",
    options: [
      { label: "친구들에게 바로 눈 오면 만나자고 연락한다", tag: "E" },
      { label: "창가 자리에서 혼자 보려고 기다린다", tag: "I" },
    ],
  },
  {
    id: 2,
    text: "겨울 주말을 보내는 방식은?",
    options: [
      { label: "스케이트장이나 겨울 축제에 사람들과 간다", tag: "E" },
      { label: "이불 속에서 귤 까먹으며 영화 본다", tag: "I" },
    ],
  },
  {
    id: 3,
    text: "붕어빵 가게를 발견하면?",
    options: [
      { label: "같이 있는 사람 몫까지 넉넉히 산다", tag: "E" },
      { label: "내 몫만 조용히 사서 걸으며 먹는다", tag: "I" },
    ],
  },
  {
    id: 4,
    text: "겨울 간식을 고를 때 나는?",
    options: [
      { label: "늘 먹던 익숙한 맛으로 고른다", tag: "S" },
      { label: "이번 겨울 새로 나온 맛부터 먹어 본다", tag: "N" },
    ],
  },
  {
    id: 5,
    text: "겨울 여행지를 정할 때 먼저 보는 건?",
    options: [
      { label: "날씨, 교통, 숙소 같은 실제 조건", tag: "S" },
      { label: "그곳에서 보낼 장면과 분위기", tag: "N" },
    ],
  },
  {
    id: 6,
    text: "눈 오는 날 산책하면 눈에 들어오는 건?",
    options: [
      { label: "발밑 미끄러운 길과 쌓인 눈의 높이", tag: "S" },
      { label: "눈 덮인 거리의 낯선 풍경", tag: "N" },
    ],
  },
  {
    id: 7,
    text: "겨울 옷을 살 때 기준은?",
    options: [
      { label: "얼마나 따뜻하고 오래 입을 수 있는지", tag: "T" },
      { label: "입었을 때 기분이 좋아지는지", tag: "F" },
    ],
  },
  {
    id: 8,
    text: "친구가 춥다고 하면?",
    options: [
      { label: "핫팩이 어디서 싼지 알려 준다", tag: "T" },
      { label: "내 목도리를 먼저 둘러 준다", tag: "F" },
    ],
  },
  {
    id: 9,
    text: "겨울 제철 음식을 챙기는 이유는?",
    options: [
      { label: "이때 먹어야 맛도 좋고 값도 싸서", tag: "T" },
      { label: "그 계절에만 느끼는 기분이 좋아서", tag: "F" },
    ],
  },
  {
    id: 10,
    text: "겨울에만 할 수 있는 일 목록은?",
    options: [
      { label: "12월 초에 미리 적어 두고 하나씩 한다", tag: "J" },
      { label: "생각날 때마다 바로 해 본다", tag: "P" },
    ],
  },
  {
    id: 11,
    text: "눈 오는 날 약속이 생기면?",
    options: [
      { label: "길과 시간을 미리 확인하고 일찍 출발한다", tag: "J" },
      { label: "가는 길에 풍경 구경하며 천천히 간다", tag: "P" },
    ],
  },
  {
    id: 12,
    text: "겨울이 끝나갈 때 나는?",
    options: [
      { label: "못 해 본 겨울 일정을 서둘러 채운다", tag: "J" },
      { label: "다음 겨울에 하면 된다고 생각한다", tag: "P" },
    ],
  },
];
