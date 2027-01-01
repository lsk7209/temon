"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTopicGroupId, withTopic, type TopicGroupId } from "@/lib/quiz-topic-copy";

type AnswerContent = {
  summary: string;
  bestFor: string;
  usefulSignal: string;
  nextClicks: string[];
};

function getAnswerContent(quizTitle: string): AnswerContent {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("drama") || lowerTitle.includes("드라마")) {
    return {
      summary: `${withTopic(quizTitle)} K-드라마 클리셰 상황에서 나의 선택을 분석해 드라마 속 캐릭터 유형을 알려주는 테스트예요. 긴장감·애정 표현·페이스 조절 방식을 바탕으로 나만의 캐릭터 아키타입을 찾아줍니다.`,
      bestFor:
        "친구, 파트너와 비교하거나 좋아하는 드라마 캐릭터와 나를 대조해보고 싶은 분",
      usefulSignal:
        "갈등 대응 방식, 감정 표현 페이스, 사회적 에너지의 표출 방식",
      nextClicks: [
        "가벼운 라이프스타일 테스트와 비교해보기",
        "결과를 공유해서 그룹 케미 확인하기",
        "평일 루틴을 기준으로 다시 테스트해보기",
      ],
    };
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("k-pop") ||
    lowerTitle.includes("아이돌")
  ) {
    return {
      summary: `${withTopic(quizTitle)} 아이돌 그룹 상황에서 나의 포지션을 찾아주는 테스트예요. 팬덤 지식이 아닌 실제 팀 내 행동 방식을 분석해 리더십·분위기·서포트 역할 중 나의 자연스러운 포지션을 알려줍니다.`,
      bestFor: "팀·채팅방·친구 모임에서 나의 역할이 궁금한 분",
      usefulSignal:
        "리더십 선호도, 감정 표현 방식, 주목받는 것에 대한 편안함, 그룹 조율 스타일",
      nextClicks: [
        "드라마 캐릭터 테스트와 비교해보기",
        "결과 페이지에서 실제 팀 행동과 매칭해보기",
        "관심 있는 다른 엔터테인먼트 테스트 이어서 보기",
      ],
    };
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려동물")) {
    return {
      summary: `${withTopic(quizTitle)} 라이프스타일 선택을 통해 나에게 잘 맞는 반려동물 유형을 찾아주는 테스트예요. 애착 방식·생활 리듬·자극 선호도를 분석해 나의 성격과 찰떡인 펫을 추천해줍니다.`,
      bestFor: "거창한 이론 없이 따뜻하고 직관적인 성격 결과를 원하는 분",
      usefulSignal: "집 안 루틴, 감수성, 친밀감 욕구, 사회적 배터리 패턴",
      nextClicks: [
        "음식·공부 테스트와 비교해보기",
        "결과를 활용해 일상 루틴 설명해보기",
        "친구와 공유해서 차이점 확인하기",
      ],
    };
  }

  if (
    lowerTitle.includes("ramen") ||
    lowerTitle.includes("라면") ||
    lowerTitle.includes("coffee") ||
    lowerTitle.includes("커피")
  ) {
    return {
      summary: `${withTopic(quizTitle)} 익숙한 음식 선택을 통해 루틴·편안함·호기심·결정 스타일을 파악하는 테스트예요. 일상 속 선택이 반영된 결과라 공감도와 공유 욕구가 높아요.`,
      bestFor: "가볍게 시작해서 평소 고르는 습관을 돌아보고 싶은 분",
      usefulSignal:
        "컴포트존, 새로운 것에 대한 수용도, 반복 행동 패턴, 편의 선호도",
      nextClicks: [
        "다른 음식 주제 테스트 이어보기",
        "결과를 실제 주문 습관과 비교해보기",
        "관련 테스트도 이어서 풀어보기",
      ],
    };
  }

  if (lowerTitle.includes("study") || lowerTitle.includes("공부")) {
    return {
      summary: `${withTopic(quizTitle)} 집중력·반복 학습·계획 수립·마감 대응 방식을 분석해 나만의 공부 유형을 알려주는 테스트예요. 단순 판단이 아니라 실제로 활용할 수 있는 패턴을 찾아줍니다.`,
      bestFor: "복습 리듬·노트 필기·시험 준비 방식을 개선하고 싶은 분",
      usefulSignal: "집중 스타일, 압박 상황 반응, 복습 리듬, 구조 수용 방식",
      nextClicks: [
        "결과를 바탕으로 습관 하나 바꿔보기",
        "시험 기간 후 다시 테스트해보기",
        "아침 루틴·폰 습관 테스트와 비교해보기",
      ],
    };
  }

  if (lowerTitle.includes("alarm") || lowerTitle.includes("알람")) {
    return {
      summary: `${withTopic(quizTitle)} 아침 루틴 설계를 위한 테스트예요. 단순히 부지런함을 측정하는 게 아니라 기상 저항의 원인 패턴을 분석해 나만의 모닝 루틴 해결책을 찾아줍니다.`,
      bestFor: "좋은 의도에도 아침이 계속 흔들리는 이유가 궁금한 분",
      usefulSignal:
        "알람 반응 패턴, 첫 행동 모멘텀, 회복 속도, 아침 시스템 약점",
      nextClicks: [
        "결과 페이지를 하나의 변화 액션플랜으로 활용하기",
        "평일과 주말 행동 비교해보기",
        "다른 습관 테스트로 패턴 겹침 확인하기",
      ],
    };
  }

  if (lowerTitle.includes("숏폼")) {
    return {
      summary: `${withTopic(quizTitle)} 짧은 영상을 고르고, 넘기고, 나누는 방식으로 나의 숏폼 습관을 알려 주는 테스트예요. 보는 시간을 탓하기보다 내가 어떤 재미를 찾는지 알아보는 데 초점을 둡니다.`,
      bestFor: "새해에 스마트폰 사용 습관을 돌아보고 싶은 분",
      usefulSignal: "공유와 저장 사이의 선택, 영상을 고르는 기준, 시청 시간을 다루는 방식",
      nextClicks: [
        "결과의 '화면 밖에서 해 보면 좋은 것' 하나 정하기",
        "친구와 결과를 비교해 영상 취향 이야기하기",
        "새해 키워드 테스트도 이어서 해 보기",
      ],
    };
  }

  if (lowerTitle.includes("러닝") || lowerTitle.includes("달리기")) {
    return {
      summary: `${withTopic(quizTitle)} 러닝을 시작한 계기, 코스와 러닝화를 고르는 기준, 목표를 세우는 방식으로 나에게 맞는 달리기 방식을 알려 주는 테스트예요. 기록보다 오래 즐겁게 달리는 방법을 찾는 데 초점을 둡니다.`,
      bestFor: "러닝을 막 시작했거나, 혼자 뛸지 크루에 나갈지 고민하는 분",
      usefulSignal: "함께와 혼자 사이의 선호, 목표를 세우는 기준, 훈련 계획을 지키는 방식",
      nextClicks: [
        "함께 뛰는 친구와 결과 비교하기",
        "결과의 '다음 러닝에 해 보면 좋은 것' 하나 정하기",
        "저녁 운동 습관 테스트도 이어서 해 보기",
      ],
    };
  }

  if (lowerTitle.includes("상장")) {
    return {
      summary: `${withTopic(quizTitle)} 한 해 동안 힘을 얻은 순간과 쉬는 방식, 보람을 느낀 이유를 돌아보며 나에게 어울리는 연말 상장을 건네는 테스트예요. 성과를 세지 않고 한 해를 보낸 방식을 칭찬하는 데 초점을 둡니다.`,
      bestFor: "연말 모임에서 서로의 한 해를 가볍게 이야기해 보고 싶은 분",
      usefulSignal: "충전 방식, 보람을 느끼는 기준, 계획을 지키는 방식",
      nextClicks: [
        "친구에게 결과를 보내 서로 상장 비교하기",
        "새해 키워드 테스트로 내년 방향 정해 보기",
        "결과의 '내년에 챙기면 좋은 것' 하나 골라 적어 두기",
      ],
    };
  }

  if (lowerTitle.includes("새해")) {
    return {
      summary: `${withTopic(quizTitle)} 새해를 맞는 장소, 목표를 세우는 방식, 계획이 흔들릴 때 나를 붙잡는 것을 보고 새해를 시작하는 나만의 방식을 알려 주는 테스트예요. 운세가 아니라 지금 내가 바라는 시작 방식을 비춰 줍니다.`,
      bestFor: "새해 목표가 너무 많아 한 가지 방향으로 정리하고 싶은 분",
      usefulSignal: "목표를 세우는 방식, 동기를 얻는 곳, 1월을 시작하는 속도",
      nextClicks: [
        "결과를 새 다이어리 첫 장에 적어 두기",
        "가족이나 친구와 결과를 나누며 새해 인사하기",
        "2026 올해의 상장 테스트로 지난 한 해도 돌아보기",
      ],
    };
  }

  if (lowerTitle.includes("겨울")) {
    return {
      summary: `${withTopic(quizTitle)} 첫눈 소식, 겨울 주말, 겨울 간식과 여행을 고르는 장면으로 겨울을 즐기는 나만의 방식을 알려 주는 테스트예요. 추운 계절에 무엇을 챙기면 즐거울지 정하는 데 도움이 됩니다.`,
      bestFor: "이번 겨울에 친구나 가족과 함께 할 일을 정하고 싶은 분",
      usefulSignal: "에너지를 얻는 곳, 익숙함과 새로움 사이의 선택, 계획과 즉흥의 균형",
      nextClicks: [
        "결과의 '이번 겨울에 해 보면 좋은 것' 하나 정하기",
        "친구와 결과를 비교해 겨울 약속 잡기",
        "새해 키워드 테스트도 이어서 해 보기",
      ],
    };
  }

  return getTopicFallback(quizTitle);
}

type TopicGroupCopy = Omit<AnswerContent, "summary">;

// 주제별 전용 문구가 없는 퀴즈는 제목의 주제어로 묶어 안내 문구를 고른다.
const TOPIC_GROUP_COPY: Record<TopicGroupId, TopicGroupCopy> = {
  style: {
    bestFor: "옷과 소품을 고르는 나만의 기준이 궁금한 분",
    usefulSignal: "익숙한 스타일과 새 시도 사이의 선택, 실용과 분위기 중 먼저 보는 것, 그날 기분이 고르는 데 미치는 영향",
    nextClicks: [
      "친구와 결과를 비교해 서로의 스타일 이야기 나누기",
      "결과를 보고 다음에 고를 때 기준 하나 정하기",
      "다른 스타일·취향 테스트도 이어서 해 보기",
    ],
  },
  habit: {
    bestFor: "계획을 세우고 기록하는 나만의 방식을 돌아보고 싶은 분",
    usefulSignal: "미리 정해 두는 정도, 계획이 흐트러졌을 때 다시 시작하는 방법, 기록을 이어 가는 힘",
    nextClicks: [
      "결과에 나온 작은 습관 하나를 이번 주에 시도해 보기",
      "같이 계획을 세우는 사람과 결과 비교하기",
      "다른 습관·루틴 테스트도 이어서 해 보기",
    ],
  },
  pet: {
    bestFor: "반려동물과 함께하는 생활에서 나의 습관과 취향이 궁금한 분",
    usefulSignal: "돌봄을 미리 계획하는 정도, 반려동물의 신호를 읽는 방식, 새 용품을 고르는 기준",
    nextClicks: [
      "가족이나 함께 돌보는 사람과 결과 비교하기",
      "결과를 보고 돌봄 습관 하나 정리해 보기",
      "다른 반려동물 테스트도 이어서 해 보기",
    ],
  },
  social: {
    bestFor: "친구나 가족, 주변 사람과 마음을 주고받는 내 방식이 궁금한 분",
    usefulSignal: "먼저 연락하는지 기다리는지, 마음을 표현하는 말투, 서운함을 푸는 방식",
    nextClicks: [
      "결과를 보고 오랜만에 안부 한 번 전해 보기",
      "가까운 사람과 결과를 비교해 이야기 나누기",
      "다른 관계·소통 테스트도 이어서 해 보기",
    ],
  },
  study: {
    bestFor: "공부나 배움을 이어 가는 나만의 방식을 돌아보고 싶은 분",
    usefulSignal: "계획을 세우는 방식, 집중이 잘 되는 환경, 막혔을 때 다시 시작하는 방법",
    nextClicks: [
      "결과에 나온 공부 습관 하나만 이번 주에 시도해 보기",
      "같이 공부하는 친구와 결과 비교하기",
      "다른 공부·배움 테스트도 이어서 해 보기",
    ],
  },
  media: {
    bestFor: "음악이나 영상을 고르고 즐기는 나만의 방식이 궁금한 분",
    usefulSignal: "익숙한 것과 새로운 것 사이의 선택, 혼자 즐기는지 함께 나누는지, 몰입하는 방식",
    nextClicks: [
      "친구와 결과를 비교해 서로 추천 목록 나누기",
      "결과를 보고 새로운 장르 하나 골라 보기",
      "다른 음악·영상 취향 테스트도 이어서 해 보기",
    ],
  },
  travel: {
    bestFor: "여행이나 외출 때 내가 무엇을 먼저 챙기는지 알고 싶은 분",
    usefulSignal: "미리 계획하는 정도, 이동 동선을 고르는 기준, 예상과 다를 때의 대처",
    nextClicks: [
      "다음 외출이나 여행 준비 때 결과 떠올려 보기",
      "같이 다니는 사람과 결과 비교하기",
      "다른 여행·외출 테스트도 이어서 해 보기",
    ],
  },
  wellness: {
    bestFor: "몸을 챙기는 나만의 습관을 가볍게 돌아보고 싶은 분",
    usefulSignal: "꾸준히 하는 방식, 몸의 신호를 알아차리는 속도, 혼자와 함께 사이의 선호",
    nextClicks: [
      "결과에 나온 습관 하나를 작게 시작해 보기",
      "가족이나 친구와 결과를 비교해 이야기 나누기",
      "다른 생활 습관 테스트도 이어서 해 보기",
    ],
  },
  mind: {
    bestFor: "감정을 다루고 표현하는 내 방식을 돌아보고 싶은 분",
    usefulSignal: "감정을 알아차리는 속도, 털어놓는 상대와 방식, 마음을 가라앉히는 방법",
    nextClicks: [
      "결과를 보고 나에게 맞는 마음 정리법 하나 정하기",
      "믿을 만한 사람과 결과를 나누며 이야기해 보기",
      "다른 마음 습관 테스트도 이어서 해 보기",
    ],
  },
  digital: {
    bestFor: "하루 중 화면을 보는 시간과 쓰는 방식을 돌아보고 싶은 분",
    usefulSignal: "화면을 보는 시간대, 정보를 고르고 정리하는 방식, 화면을 내려놓는 기준",
    nextClicks: [
      "결과를 보고 알림이나 화면 시간 설정 하나 바꿔 보기",
      "친구와 결과를 비교해 디지털 습관 이야기하기",
      "다른 디지털 습관 테스트도 이어서 해 보기",
    ],
  },
  food: {
    bestFor: "메뉴를 고를 때 나만의 기준이 궁금하거나 친구와 입맛을 비교해 보고 싶은 분",
    usefulSignal: "익숙한 맛과 새 메뉴 사이의 선택, 고르는 속도, 함께 먹을 때의 배려",
    nextClicks: [
      "다음 식사 때 결과에 나온 메뉴 하나 골라 보기",
      "같이 먹는 사람과 결과 비교하기",
      "다른 음식 취향 테스트도 이어서 해 보기",
    ],
  },
  work: {
    bestFor: "일하는 날의 루틴과 동료와 맞춰 가는 방식을 돌아보고 싶은 분",
    usefulSignal: "하루를 시작하고 마무리하는 방식, 계획과 즉흥 사이의 균형, 함께 일할 때의 태도",
    nextClicks: [
      "결과를 보고 내일 아침 루틴 하나 바꿔 보기",
      "동료와 결과를 나누며 일하는 방식 이야기하기",
      "다른 직장 생활 테스트도 이어서 해 보기",
    ],
  },
  home: {
    bestFor: "집에서 반복하는 작은 습관을 돌아보고 더 편한 방법을 찾고 싶은 분",
    usefulSignal: "미루는 일과 바로 하는 일의 기준, 정리하는 순서, 나만의 편한 루틴",
    nextClicks: [
      "결과에 나온 습관 하나만 일주일 동안 바꿔 보기",
      "가족이나 함께 사는 사람과 결과 비교하기",
      "다른 생활 습관 테스트도 이어서 해 보기",
    ],
  },
  rest: {
    bestFor: "쉬는 시간을 어떻게 보내야 잘 쉬었다고 느끼는지 궁금한 분",
    usefulSignal: "혼자와 함께 사이의 선호, 계획한 쉼과 즉흥적인 쉼, 에너지를 채우는 방식",
    nextClicks: [
      "이번 주말에 결과에 나온 활동 하나 해 보기",
      "친구와 결과를 비교해 같이 할 일 정하기",
      "다른 주말·취미 테스트도 이어서 해 보기",
    ],
  },
  relationship: {
    bestFor: "연애에서 반복되는 내 반응을 가볍게 돌아보고 싶은 분",
    usefulSignal: "연락의 온도, 서운함을 표현하는 방식, 거리를 두고 회복하는 속도",
    nextClicks: [
      "결과를 보고 내 연락 습관 하나 돌아보기",
      "가까운 사람과 결과를 비교해 이야기 나누기",
      "다른 관계 테스트도 이어서 해 보기",
    ],
  },
  shopping: {
    bestFor: "물건을 사거나 돈을 쓸 때 나만의 기준을 알아보고 싶은 분",
    usefulSignal: "가격과 만족 사이의 기준, 비교하는 시간, 충동과 계획 사이의 균형",
    nextClicks: [
      "다음 장보기 전에 결과의 기준 하나 떠올려 보기",
      "친구와 결과를 비교해 소비 습관 이야기하기",
      "다른 쇼핑·소비 테스트도 이어서 해 보기",
    ],
  },
};

function getTopicFallback(quizTitle: string): AnswerContent {
  const groupId = getTopicGroupId(quizTitle);
  const group = groupId ? TOPIC_GROUP_COPY[groupId] : null;
  const summary = `${withTopic(quizTitle)} 평소 자주 마주치는 장면에서 고른 답을 모아 나만의 유형을 보여 주는 테스트예요. 맞고 틀린 답은 없고, 무엇을 먼저 보고 고르는지 돌아보는 데 초점을 둡니다.`;

  if (group) {
    return {
      summary,
      bestFor: group.bestFor,
      usefulSignal: group.usefulSignal,
      nextClicks: group.nextClicks,
    };
  }

  return {
    summary,
    bestFor: "가볍게 결과를 확인하고 관련 테스트를 이어서 즐기고 싶은 분",
    usefulSignal: "기본 선호도, 에너지 방향, 반복적인 결정 패턴",
    nextClicks: [
      "테스트 빠르게 완료하기",
      "결과 페이지 가이드 확인하기",
      "관련 테스트 바로 열어보기",
    ],
  };
}

export function AnswerEngineSection({ quizTitle }: { quizTitle: string }) {
  const content = getAnswerContent(quizTitle);

  return (
    <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
      <CardContent className="p-8 md:p-12">
        <div className="space-y-6">
          <div className="space-y-3">
            <Badge
              variant="secondary"
              className="bg-sky-700 text-white hover:bg-sky-700"
            >
              테스트 안내
            </Badge>
            <h2 className="text-2xl font-bold text-gray-900">
              이 테스트, 이런 분께 딱 맞아요
            </h2>
            <p className="text-gray-600 leading-relaxed">{content.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">추천 대상</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {content.bestFor}
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">분석 포인트</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {content.usefulSignal}
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">다음 추천</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {content.nextClicks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
