/**
 * 올해의 상장 테스트 질문 데이터.
 * 12문항, MBTI E/I · S/N · T/F · J/P 축 각 3문항.
 * 한 해를 어떻게 보냈는지 돌아보는 장면으로 구성.
 */

export type OptionTag = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface Question {
  id: number;
  text: string;
  options: { label: string; tag: OptionTag }[];
}

export const YEAR_END_AWARD_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "올해 가장 기억에 남는 주말을 떠올리면?",
    options: [
      { label: "여럿이 모여 늦게까지 웃고 떠들던 날", tag: "E" },
      { label: "혼자 좋아하는 일에 푹 빠져 있던 날", tag: "I" },
    ],
  },
  {
    id: 2,
    text: "올해 지친 날, 나를 다시 일으킨 건?",
    options: [
      { label: "친구를 만나 수다로 털어 내기", tag: "E" },
      { label: "연락을 잠시 끄고 혼자 쉬기", tag: "I" },
    ],
  },
  {
    id: 3,
    text: "연말 모임 초대가 연달아 오면?",
    options: [
      { label: "일정이 겹쳐도 최대한 다 들른다", tag: "E" },
      { label: "꼭 보고 싶은 사람만 골라 만난다", tag: "I" },
    ],
  },
  {
    id: 4,
    text: "올해를 한 장으로 남긴다면 고르는 사진은?",
    options: [
      { label: "날짜와 장소가 또렷한 기록 사진", tag: "S" },
      { label: "그때 기분이 담긴 흐릿한 풍경 사진", tag: "N" },
    ],
  },
  {
    id: 5,
    text: "올해 잘한 일을 꼽으라면 먼저 떠오르는 건?",
    options: [
      { label: "매일 꾸준히 해낸 작은 습관", tag: "S" },
      { label: "처음 시도해 본 새로운 도전", tag: "N" },
    ],
  },
  {
    id: 6,
    text: "한 해 결산을 적을 때 나는?",
    options: [
      { label: "월별로 있었던 일을 차례대로 적는다", tag: "S" },
      { label: "올해를 한 단어로 정하고 이야기를 풀어 간다", tag: "N" },
    ],
  },
  {
    id: 7,
    text: "올해 가장 뿌듯했던 순간의 이유는?",
    options: [
      { label: "목표한 숫자를 실제로 달성해서", tag: "T" },
      { label: "누군가에게 고맙다는 말을 들어서", tag: "F" },
    ],
  },
  {
    id: 8,
    text: "친구가 올해 힘들었다고 털어놓으면?",
    options: [
      { label: "무엇이 문제였는지 같이 정리해 준다", tag: "T" },
      { label: "얼마나 힘들었을지 먼저 들어 준다", tag: "F" },
    ],
  },
  {
    id: 9,
    text: "올해 아쉬웠던 일을 돌아볼 때 나는?",
    options: [
      { label: "원인을 따져 내년에 바꿀 점을 찾는다", tag: "T" },
      { label: "그때 내 마음이 어땠는지부터 돌아본다", tag: "F" },
    ],
  },
  {
    id: 10,
    text: "12월 달력을 보면 나는?",
    options: [
      { label: "남은 일과 약속을 이미 다 채워 두었다", tag: "J" },
      { label: "비워 두고 그때그때 정하는 편이다", tag: "P" },
    ],
  },
  {
    id: 11,
    text: "올해 세운 계획은 어떻게 됐나?",
    options: [
      { label: "목록을 보며 하나씩 지워 나갔다", tag: "J" },
      { label: "하다 보니 전혀 다른 걸 하게 됐다", tag: "P" },
    ],
  },
  {
    id: 12,
    text: "새해 첫날을 보내는 방식은?",
    options: [
      { label: "올해 목표와 일정을 미리 정리한다", tag: "J" },
      { label: "푹 자고 일어나서 하고 싶은 걸 한다", tag: "P" },
    ],
  },
];
