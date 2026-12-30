/**
 * 숏폼 습관 테스트 질문 데이터.
 * 12문항, MBTI E/I · S/N · T/F · J/P 축 각 3문항.
 */

export type OptionTag = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface Question {
  id: number;
  text: string;
  options: { label: string; tag: OptionTag }[];
}

export const SHORTFORM_HABIT_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "재미있는 짧은 영상을 보면?",
    options: [
      { label: "바로 친구에게 보내거나 단체방에 올린다", tag: "E" },
      { label: "저장해 두고 혼자 다시 본다", tag: "I" },
    ],
  },
  {
    id: 2,
    text: "숏폼을 가장 많이 보는 때는?",
    options: [
      { label: "사람들과 이야기하다 화제가 나왔을 때", tag: "E" },
      { label: "혼자 쉬는 시간이나 잠들기 전", tag: "I" },
    ],
  },
  {
    id: 3,
    text: "댓글창을 대하는 나는?",
    options: [
      { label: "재미있는 댓글을 달고 반응을 본다", tag: "E" },
      { label: "읽기만 하고 조용히 넘긴다", tag: "I" },
    ],
  },
  {
    id: 4,
    text: "추천 영상 가운데 먼저 누르는 건?",
    options: [
      { label: "요리법, 정리 팁처럼 바로 써먹을 정보", tag: "S" },
      { label: "처음 보는 세계, 엉뚱한 상상 콘텐츠", tag: "N" },
    ],
  },
  {
    id: 5,
    text: "영상을 넘기는 기준은?",
    options: [
      { label: "첫 3초에 보여 주는 장면이 확실한지", tag: "S" },
      { label: "뒤에 어떤 이야기가 나올지 궁금한지", tag: "N" },
    ],
  },
  {
    id: 6,
    text: "요즘 유행하는 챌린지를 보면?",
    options: [
      { label: "동작이나 방법을 그대로 따라 해 본다", tag: "S" },
      { label: "나만의 방식으로 바꿔 보고 싶어진다", tag: "N" },
    ],
  },
  {
    id: 7,
    text: "보다가 시간이 훌쩍 지난 걸 알았을 때?",
    options: [
      { label: "얼마나 봤는지 사용 시간부터 확인한다", tag: "T" },
      { label: "재미있었으면 괜찮다고 생각한다", tag: "F" },
    ],
  },
  {
    id: 8,
    text: "친구가 보낸 영상이 별로였다면?",
    options: [
      { label: "솔직하게 내 취향은 아니라고 말한다", tag: "T" },
      { label: "웃긴 이모티콘으로 반응해 준다", tag: "F" },
    ],
  },
  {
    id: 9,
    text: "팔로우를 정하는 기준은?",
    options: [
      { label: "믿을 만한 정보를 꾸준히 올리는지", tag: "T" },
      { label: "보고 나면 기분이 좋아지는지", tag: "F" },
    ],
  },
  {
    id: 10,
    text: "숏폼 보는 시간은 어떻게 하나?",
    options: [
      { label: "하루 몇 분처럼 미리 정해 두고 본다", tag: "J" },
      { label: "특별히 정하지 않고 볼 때 본다", tag: "P" },
    ],
  },
  {
    id: 11,
    text: "마음에 드는 영상은?",
    options: [
      { label: "주제별 폴더에 정리해 저장한다", tag: "J" },
      { label: "일단 저장하고 나중에 찾는다", tag: "P" },
    ],
  },
  {
    id: 12,
    text: "숏폼을 줄여 보기로 했다면?",
    options: [
      { label: "앱 시간 제한을 걸고 지킨다", tag: "J" },
      { label: "다른 재미있는 일을 찾아 자연스럽게 줄인다", tag: "P" },
    ],
  },
];
