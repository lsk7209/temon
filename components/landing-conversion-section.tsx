"use client";

import { Card, CardContent } from "@/components/ui/card";
import { getTopicGroupId, type TopicGroupId } from "@/lib/quiz-topic-copy";

type LandingConversionContent = {
  comparePoints: string[];
  stayReasons: string[];
};

const TOPIC_GROUP_CONVERSION: Record<TopicGroupId, LandingConversionContent> = {
  style: {
    comparePoints: [
      "옷, 소품, 색을 고르는 평범한 순간을 물어서 부담 없이 답할 수 있어요.",
      "친구와 결과를 비교하면 서로 고르는 기준이 왜 다른지 알 수 있어요.",
      "익숙한 것을 고르는 쪽인지 새로운 것을 시도하는 쪽인지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 스타일·취향 테스트와 함께 보면 나만의 고르는 기준이 더 잘 보여요.",
      "정답이 있는 테스트가 아니니 가볍게 참고하면 돼요.",
    ],
  },
  habit: {
    comparePoints: [
      "계획을 세우고 기록하고 다시 시작하는 일상 장면을 물어서 공감하며 답할 수 있어요.",
      "가까운 사람과 결과를 비교하면 서로 잘 맞는 계획 방식을 찾기 쉬워요.",
      "미리 정하는 쪽인지 그때그때 맞추는 쪽인지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 습관·루틴 테스트와 함께 보면 나에게 맞는 하루 흐름이 보여요.",
      "결과에서 작은 방법 하나만 골라 시작해 봐도 충분해요.",
    ],
  },
  pet: {
    comparePoints: [
      "반려동물과 함께하는 생활을 떠올리며 답할 수 있어서 부담 없이 시작할 수 있어요.",
      "가족이나 친구와 결과를 비교하면 반려동물을 대하는 방식이 서로 어떻게 다른지 알 수 있어요.",
      "미리 준비하는 쪽인지 그때그때 맞추는 쪽인지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 반려동물 테스트와 함께 보면 나와 반려동물의 생활이 더 잘 보여요.",
      "결과는 반려동물의 건강이나 성격을 진단하지 않으니 가볍게 참고하면 돼요.",
    ],
  },
  social: {
    comparePoints: [
      "인사, 답장, 사과처럼 사람 사이에서 자주 겪는 장면을 물어서 공감하며 답할 수 있어요.",
      "친구나 가족과 결과를 비교하면 서로의 연락 속도와 표현 방식을 이해하기 쉬워요.",
      "먼저 다가가는 쪽인지 기다리는 쪽인지가 결과에 자연스럽게 드러나요.",
    ],
    stayReasons: [
      "다른 관계·소통 테스트와 함께 보면 반복되는 내 습관이 더 잘 보여요.",
      "결과는 관계를 판단하지 않으니 대화를 시작하는 소재로 가볍게 쓰면 돼요.",
    ],
  },
  study: {
    comparePoints: [
      "공부를 시작하고, 이어 가고, 마무리하는 장면을 물어서 공감하며 답할 수 있어요.",
      "같이 공부하는 사람과 결과를 비교하면 서로 집중하는 방식이 왜 다른지 알 수 있어요.",
      "계획대로 하는지 그날 흐름에 맞추는지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 공부·배움 테스트와 함께 보면 나에게 맞는 학습 루틴이 더 잘 보여요.",
      "결과에 나온 습관 하나만 바꿔 봐도 공부가 조금 편해질 수 있어요.",
    ],
  },
  media: {
    comparePoints: [
      "음악을 고르고 영상을 보는 순간의 작은 선택을 물어서 답하기 쉬워요.",
      "친구와 결과를 비교하면 서로의 취향을 추천해 주기 좋아요.",
      "익숙한 것을 반복하는지 새로운 것을 찾는지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 음악·영상 테스트와 함께 보면 내 취향의 공통점이 보여요.",
      "결과를 보고 새로운 장르를 하나 골라 보는 재미가 있어요.",
    ],
  },
  travel: {
    comparePoints: [
      "준비, 이동, 도착처럼 여행이나 외출의 장면을 물어서 편하게 답할 수 있어요.",
      "같이 다니는 사람과 결과를 비교하면 일정과 속도를 맞추기 쉬워요.",
      "미리 계획하는지 그때그때 정하는지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 여행·외출 테스트와 함께 보면 내 이동 습관이 더 잘 보여요.",
      "다음 외출 준비 때 결과를 가볍게 떠올려 볼 수 있어요.",
    ],
  },
  wellness: {
    comparePoints: [
      "몸을 챙기는 일상 장면을 물어서 부담 없이 답할 수 있어요.",
      "가족이나 친구와 결과를 비교하면 서로의 관리 습관을 이야기하기 좋아요.",
      "꾸준히 하는 쪽인지 상황에 맞추는 쪽인지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 생활 습관 테스트와 함께 보면 하루 루틴 전체가 보여요.",
      "결과는 건강 상태를 진단하지 않으니 가볍게 참고하면 돼요.",
    ],
  },
  mind: {
    comparePoints: [
      "감정을 느끼고 표현하는 일상 장면을 물어서 나를 돌아보기 좋아요.",
      "가까운 사람과 결과를 비교하면 서로 위로받는 방식이 다르다는 걸 알 수 있어요.",
      "정답을 고르는 퀴즈가 아니라 평소 습관을 묻는 질문이라 부담이 적어요.",
    ],
    stayReasons: [
      "다른 마음 습관 테스트와 함께 보면 나에게 맞는 정리법을 찾기 쉬워요.",
      "결과는 마음 상태를 진단하지 않으니 가볍게 참고하면 돼요.",
    ],
  },
  digital: {
    comparePoints: [
      "알림을 확인하는 때, 정보를 저장하는 방식처럼 매일 반복하는 행동을 물어서 답하기 쉬워요.",
      "같은 기기를 써도 사람마다 쓰는 방식이 달라서 친구와 비교하는 재미가 있어요.",
      "결과를 보고 화면 시간이나 알림 설정을 하나 바꿔 볼 수 있어요.",
    ],
    stayReasons: [
      "다른 디지털 습관 테스트와 함께 보면 하루 중 화면을 쓰는 흐름이 더 잘 보여요.",
      "결과 페이지에서 비슷한 주제의 테스트로 바로 이어 갈 수 있어요.",
    ],
  },
  food: {
    comparePoints: [
      "메뉴를 고르고, 주문하고, 먹는 순간의 작은 선택을 물어서 누구나 쉽게 답할 수 있어요.",
      "같이 먹는 사람과 결과를 비교하면 서로의 입맛과 고르는 기준이 한눈에 보여요.",
      "익숙한 맛을 고르는지 새 메뉴에 도전하는지가 결과에 자연스럽게 드러나요.",
    ],
    stayReasons: [
      "다른 음식 취향 테스트와 함께 보면 내 입맛의 공통점을 찾기 쉬워요.",
      "다음 식사 메뉴를 고를 때 결과를 가볍게 떠올려 볼 수 있어요.",
    ],
  },
  work: {
    comparePoints: [
      "출근길, 회의, 퇴근 뒤처럼 일하는 날의 장면을 물어서 공감하며 답할 수 있어요.",
      "동료와 결과를 나누면 서로 일하는 속도와 방식이 왜 다른지 이해하기 쉬워요.",
      "계획대로 움직이는지 상황에 맞춰 움직이는지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 직장 생활 테스트와 함께 보면 일하는 하루의 패턴이 더 또렷해져요.",
      "결과를 보고 내일 루틴 하나를 바꿔 볼 수 있어요.",
    ],
  },
  home: {
    comparePoints: [
      "정리, 세탁, 아침 준비처럼 집에서 매일 하는 일을 물어서 답하기 쉬워요.",
      "함께 사는 사람과 결과를 비교하면 집안일을 나누는 이야기를 꺼내기 좋아요.",
      "미루는 일과 바로 하는 일의 기준이 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 생활 습관 테스트와 함께 보면 하루 루틴 전체가 보여요.",
      "결과에 나온 습관 하나만 바꿔 봐도 생활이 조금 편해질 수 있어요.",
    ],
  },
  rest: {
    comparePoints: [
      "주말, 취미, 약속처럼 쉬는 시간의 장면을 물어서 편하게 답할 수 있어요.",
      "친구와 결과를 비교하면 같이 놀 때 서로 원하는 쉼이 무엇인지 알 수 있어요.",
      "혼자 쉬는 쪽인지 함께 노는 쪽인지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 주말·취미 테스트와 함께 보면 잘 쉬는 나만의 방법을 찾기 쉬워요.",
      "이번 주말 계획을 세울 때 결과를 참고해 볼 수 있어요.",
    ],
  },
  relationship: {
    comparePoints: [
      "연락, 서운함, 거리 두기처럼 연애에서 흔히 겪는 장면을 물어요.",
      "가까운 사람과 결과를 비교하면 서로의 반응 속도와 표현 방식을 이해하기 쉬워요.",
      "정답을 고르는 퀴즈가 아니라 내 반응을 돌아보는 질문이라 부담이 적어요.",
    ],
    stayReasons: [
      "다른 관계 테스트와 함께 보면 반복되는 내 반응이 더 잘 보여요.",
      "결과는 재미로 보는 것이니 관계를 판단하는 기준으로 쓰지 않아도 돼요.",
    ],
  },
  shopping: {
    comparePoints: [
      "할인, 브랜드, 선물처럼 물건을 고르는 순간을 물어서 답하기 쉬워요.",
      "친구와 결과를 비교하면 같은 물건도 고르는 기준이 다르다는 걸 알 수 있어요.",
      "가격을 먼저 보는지 만족을 먼저 보는지가 결과에 드러나요.",
    ],
    stayReasons: [
      "다른 쇼핑·소비 테스트와 함께 보면 내 구매 습관이 더 잘 보여요.",
      "다음 장보기 전에 결과의 기준 하나를 떠올려 볼 수 있어요.",
    ],
  },
};

function getLandingConversionContent(
  quizTitle: string,
): LandingConversionContent {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("drama") || lowerTitle.includes("드라마")) {
    return {
      comparePoints: [
        "드라마 클리셰 상황은 연애 페이스·갈등 에너지를 일반적인 성격 레이블보다 더 생생하게 보여줘요.",
        "결과를 파트너·친한 친구·좋아하는 드라마 캐릭터와 비교하는 분들이 많아요.",
        "캐릭터 유형이 직관적으로 와닿아서 공유 욕구가 높아요.",
      ],
      stayReasons: [
        "재미있는 아키타입이 실제 연애 패턴과 어떻게 연결되는지 함께 확인하면 결과가 더 와닿아요.",
        "엔터테인먼트·관계 테스트로 자연스럽게 이어져서 궁금한 결과를 계속 확인해볼 수 있어요.",
      ],
    };
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("k-pop") ||
    lowerTitle.includes("아이돌")
  ) {
    return {
      comparePoints: [
        "리더·분위기 메이커·센터·서포트 중 내 포지션을 바로 파악할 수 있어요.",
        "팬덤 지식이 아닌 실제 그룹 내 행동 방식을 기반으로 해서 공감도가 높아요.",
        "다른 엔터테인먼트 테스트와 비교하면 사회적 역할 패턴을 더 넓게 볼 수 있어요.",
      ],
      stayReasons: [
        "포지션별 차이를 미리 보면 내 결과가 왜 그렇게 나왔는지 더 쉽게 이해할 수 있어요.",
        "그룹 안에서의 내 포지션을 친구와 비교해보는 재미가 있어요.",
      ],
    };
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려동물")) {
    return {
      comparePoints: [
        "동물 메타포는 딱딱한 성격 레이블보다 감정 스타일을 훨씬 쉽게 설명해줘요.",
        "반려동물을 키우지 않아도 유용한 결과를 얻을 수 있어요.",
        "음식·루틴·라이프스타일 테스트로 자연스럽게 이어지는 주제예요.",
      ],
      stayReasons: [
        "결과가 애착 방식과 생활 리듬을 함께 짚어줘서 나를 더 잘 이해하는 데 도움이 돼요.",
        "비슷한 감정 분석 테스트로 이어서 해보면 나에 대해 더 다양하게 알아갈 수 있어요.",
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
      comparePoints: [
        "음식 선택은 가볍게 시작하지만 결과가 의외로 와닿아서 친구에게 공유하기 좋아요.",
        "라면·커피 선택은 컴포트존·호기심·반복 행동을 빠르게 드러내줘요.",
        "비슷한 음식·습관 테스트로 이어서 즐기기 좋은 주제예요.",
      ],
      stayReasons: [
        "음식 선택이 결정 스타일과 어떻게 연결되는지 알아가는 재미가 있어요.",
        "결과 페이지에서 음식·라이프스타일 테스트로 자연스럽게 이어져서 계속 둘러보기 좋아요.",
      ],
    };
  }

  const groupId = getTopicGroupId(quizTitle);
  if (groupId) return TOPIC_GROUP_CONVERSION[groupId];

  return {
    comparePoints: [
      "단순한 주제도 실제 행동 패턴과 연결되면 공감도가 높아져요.",
      "관련 테스트와 바로 비교해보면 내 성향을 더 입체적으로 알 수 있어요.",
      "다음에 볼만한 테스트를 바로 안내해줘서 헤매지 않고 이어서 즐길 수 있어요.",
    ],
    stayReasons: [
      "시작 전에 어떤 결과를 얻을 수 있는지 미리 알 수 있어서 편하게 시작할 수 있어요.",
      "관련 테스트로 자연스럽게 이어지니 궁금한 만큼 계속 둘러볼 수 있어요.",
    ],
  };
}

export function LandingConversionSection({ quizTitle }: { quizTitle: string }) {
  const content = getLandingConversionContent(quizTitle);

  return (
    <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
      <CardContent className="p-8 md:p-12">
        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-gray-900">
              이 테스트가 특별한 이유
            </h2>
            <p className="text-gray-600 leading-relaxed">
              가볍게 답하면서 평소의 나를 돌아보는 결과. 친구들과 비교하고
              공유하기도 좋아요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">비교 포인트</h3>
              <div className="space-y-3">
                {content.comparePoints.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                  >
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">
                계속 보고 싶어지는 이유
              </h3>
              <div className="space-y-3">
                {content.stayReasons.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                  >
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
