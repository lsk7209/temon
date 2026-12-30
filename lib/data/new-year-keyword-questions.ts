/**
 * 2027 새해 키워드 테스트 질문 데이터.
 * 12문항, MBTI E/I · S/N · T/F · J/P 축 각 3문항.
 * 새해를 어떻게 시작하고 싶은지 묻는 장면으로 구성.
 */

export type OptionTag = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface Question {
  id: number;
  text: string;
  options: { label: string; tag: OptionTag }[];
}

export const NEW_YEAR_KEYWORD_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "1월 1일 0시, 나는 어디에 있고 싶나?",
    options: [
      { label: "사람들과 카운트다운을 외치는 자리", tag: "E" },
      { label: "따뜻한 집에서 조용히 맞는 새해", tag: "I" },
    ],
  },
  {
    id: 2,
    text: "새해 다짐은 어떻게 하는 편인가?",
    options: [
      { label: "친구들에게 말해 두고 서로 확인한다", tag: "E" },
      { label: "혼자 적어 두고 조용히 지킨다", tag: "I" },
    ],
  },
  {
    id: 3,
    text: "새해에 꼭 해 보고 싶은 건?",
    options: [
      { label: "새로운 모임이나 동호회에 들어가기", tag: "E" },
      { label: "혼자 깊이 파고들 취미 만들기", tag: "I" },
    ],
  },
  {
    id: 4,
    text: "새해 목표를 세울 때 나는?",
    options: [
      { label: "주 3회 운동처럼 숫자로 정한다", tag: "S" },
      { label: "더 단단한 사람 되기처럼 방향으로 정한다", tag: "N" },
    ],
  },
  {
    id: 5,
    text: "새 다이어리를 펼치면 먼저 하는 일은?",
    options: [
      { label: "생일과 기념일, 고정 일정부터 옮겨 적는다", tag: "S" },
      { label: "올해 이루고 싶은 장면을 자유롭게 적는다", tag: "N" },
    ],
  },
  {
    id: 6,
    text: "올해 배워 보고 싶은 것을 고른다면?",
    options: [
      { label: "바로 써먹을 수 있는 실용 기술", tag: "S" },
      { label: "언젠가 큰 그림이 될 새로운 분야", tag: "N" },
    ],
  },
  {
    id: 7,
    text: "새해 계획이 흔들릴 때 나를 붙잡는 건?",
    options: [
      { label: "지금까지 해 온 기록과 숫자", tag: "T" },
      { label: "응원해 주는 사람들의 한마디", tag: "F" },
    ],
  },
  {
    id: 8,
    text: "새해 선물을 고를 때 기준은?",
    options: [
      { label: "실제로 자주 쓸 물건인지", tag: "T" },
      { label: "받는 사람이 기뻐할 마음이 담겼는지", tag: "F" },
    ],
  },
  {
    id: 9,
    text: "새해 인사를 보낼 때 나는?",
    options: [
      { label: "짧고 깔끔하게 한 줄로 보낸다", tag: "T" },
      { label: "사람마다 다른 말을 길게 적는다", tag: "F" },
    ],
  },
  {
    id: 10,
    text: "1월 첫 주를 보내는 방식은?",
    options: [
      { label: "새 루틴을 정해 첫날부터 시작한다", tag: "J" },
      { label: "천천히 분위기를 보며 시작한다", tag: "P" },
    ],
  },
  {
    id: 11,
    text: "올해 여행 계획은?",
    options: [
      { label: "날짜와 장소를 미리 정해 예약해 둔다", tag: "J" },
      { label: "마음이 동할 때 떠나기로 한다", tag: "P" },
    ],
  },
  {
    id: 12,
    text: "새해 목표를 못 지킨 날이 오면?",
    options: [
      { label: "계획을 다시 짜서 다음 날 바로 이어 간다", tag: "J" },
      { label: "목표를 바꿔도 괜찮다고 생각한다", tag: "P" },
    ],
  },
];
