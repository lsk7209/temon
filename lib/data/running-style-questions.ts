/**
 * 러닝 스타일 테스트 질문 데이터.
 * 12문항, MBTI E/I · S/N · T/F · J/P 축 각 3문항.
 */

export type OptionTag = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface Question {
  id: number;
  text: string;
  options: { label: string; tag: OptionTag }[];
}

export const RUNNING_STYLE_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "러닝을 시작하게 된 계기에 더 가까운 건?",
    options: [
      { label: "친구가 러닝 크루에 같이 가자고 해서", tag: "E" },
      { label: "혼자 생각을 정리할 시간이 필요해서", tag: "I" },
    ],
  },
  {
    id: 2,
    text: "주말 아침 러닝, 더 끌리는 쪽은?",
    options: [
      { label: "여럿이 함께 뛰고 끝나면 커피 한 잔", tag: "E" },
      { label: "이어폰 끼고 혼자 조용히 한강 한 바퀴", tag: "I" },
    ],
  },
  {
    id: 3,
    text: "달리기 기록을 세웠을 때 나는?",
    options: [
      { label: "바로 단체방이나 SNS에 인증한다", tag: "E" },
      { label: "앱에 저장해 두고 혼자 뿌듯해한다", tag: "I" },
    ],
  },
  {
    id: 4,
    text: "러닝 코스를 고르는 기준은?",
    options: [
      { label: "거리와 고도, 노면이 확실한 익숙한 코스", tag: "S" },
      { label: "처음 가 보는 동네를 달리는 새 코스", tag: "N" },
    ],
  },
  {
    id: 5,
    text: "러닝 중 머릿속은?",
    options: [
      { label: "페이스, 호흡, 남은 거리 생각", tag: "S" },
      { label: "이런저런 상상과 떠오르는 아이디어", tag: "N" },
    ],
  },
  {
    id: 6,
    text: "러닝화를 고를 때 나는?",
    options: [
      { label: "쿠션, 무게, 착화감을 직접 비교한다", tag: "S" },
      { label: "신었을 때 달리고 싶어지는 느낌을 본다", tag: "N" },
    ],
  },
  {
    id: 7,
    text: "목표를 정하는 방식은?",
    options: [
      { label: "10km 1시간 안쪽처럼 숫자로 정한다", tag: "T" },
      { label: "즐겁게 오래 뛰는 사람 되기처럼 정한다", tag: "F" },
    ],
  },
  {
    id: 8,
    text: "같이 뛰던 친구가 뒤처지면?",
    options: [
      { label: "오늘 페이스를 정리해 다음에 맞춰 보자고 한다", tag: "T" },
      { label: "속도를 늦추고 끝까지 같이 뛴다", tag: "F" },
    ],
  },
  {
    id: 9,
    text: "러닝이 좋은 이유를 묻는다면?",
    options: [
      { label: "체력과 기록이 눈에 보이게 늘어서", tag: "T" },
      { label: "뛰고 나면 기분이 맑아져서", tag: "F" },
    ],
  },
  {
    id: 10,
    text: "러닝 일정은 어떻게 짜나?",
    options: [
      { label: "요일과 거리를 정해 훈련표대로 뛴다", tag: "J" },
      { label: "날씨와 기분 좋은 날 나가서 뛴다", tag: "P" },
    ],
  },
  {
    id: 11,
    text: "대회 신청은?",
    options: [
      { label: "몇 달 전에 미리 신청하고 준비한다", tag: "J" },
      { label: "자리가 남아 있으면 그때 신청한다", tag: "P" },
    ],
  },
  {
    id: 12,
    text: "비 오는 날 러닝 계획이 있다면?",
    options: [
      { label: "실내 러닝이나 다른 운동으로 바로 바꾼다", tag: "J" },
      { label: "그날은 쉬고 다음에 뛴다", tag: "P" },
    ],
  },
];
