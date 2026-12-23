"use client"

/**
 * Component: MealBalanceTest
 * 식사 균형 테스트 페이지
 * @example <MealBalanceTest />
 */

import { useQuizLogic } from "@/hooks/use-quiz-logic"
import { QuizContainer } from "@/components/quiz/quiz-container"
import { getQuizColorScheme } from "@/lib/utils/quiz-color-schemes"
import type { QuizQuestion } from "@/hooks/use-quiz-logic"

const questions: QuizQuestion[] = [
  {
    id: 1,
    q: "한식당에서 밥, 국, 반찬의 균형을 맞출 때",
    a1: { text: "대충 균형을 맞춘다", tags: ["E", "P"] },
    a2: { text: "정확하게 계산해서 균형을 맞춘다", tags: ["I", "J"] },
  },
  {
    id: 2,
    q: "식당에서 메인과 사이드의 균형을 맞출 때",
    a1: { text: "대충 균형을 맞춘다", tags: ["E", "P"] },
    a2: { text: "정확하게 계산해서 균형을 맞춘다", tags: ["I", "J"] },
  },
  {
    id: 3,
    q: "식사 균형을 맞출 때 친구가 와서 같이 먹자고 할 때",
    a1: { text: "기쁘게 함께 균형을 맞춘다", tags: ["E", "F"] },
    a2: { text: "혼자 먹는 게 편하다고 거절한다", tags: ["I", "T"] },
  },
  {
    id: 4,
    q: "식사 균형을 맞추다가 맛이 예상과 다를 때",
    a1: { text: "그래도 균형을 맞춘다", tags: ["E", "F"] },
    a2: { text: "균형을 포기하고 맛있는 걸 먹는다", tags: ["I", "T"] },
  },
  {
    id: 5,
    q: "식사 균형을 맞추다가 음식이 너무 뜨거울 때",
    a1: { text: "바로 균형을 맞춘다", tags: ["E", "P"] },
    a2: { text: "식을 때까지 기다린다", tags: ["I", "J"] },
  },
  {
    id: 6,
    q: "새로운 식사 균형을 발견했을 때",
    a1: { text: "즉시 시도해본다", tags: ["E", "N"] },
    a2: { text: "신중하게 확인하고 시도한다", tags: ["I", "S"] },
  },
  {
    id: 7,
    q: "식사 균형을 맞추다가 균형이 너무 복잡할 때",
    a1: { text: "대충 간단하게 균형을 맞춘다", tags: ["E", "P"] },
    a2: { text: "체계적으로 균형을 맞춘다", tags: ["I", "J"] },
  },
  {
    id: 8,
    q: "식사 균형을 맞추다가 균형이 예상과 다를 때",
    a1: { text: "즉흥적으로 수정한다", tags: ["E", "P"] },
    a2: { text: "계획을 확인하고 수정한다", tags: ["I", "J"] },
  },
  {
    id: 9,
    q: "식사 균형을 맞추다가 균형이 너무 오래 걸릴 때",
    a1: { text: "빨리 간단하게 균형을 맞춘다", tags: ["E", "P"] },
    a2: { text: "체계적으로 균형을 맞춘다", tags: ["I", "J"] },
  },
  {
    id: 10,
    q: "식사 균형을 맞추다가 음식이 식어갈 때",
    a1: { text: "빨리 균형을 맞추고 먹는다", tags: ["E", "P"] },
    a2: { text: "계획대로 균형을 맞춘다", tags: ["I", "J"] },
  },
  {
    id: 11,
    q: "식사 균형을 맞추다가 핸드폰이 울렸을 때",
    a1: { text: "바로 받고 균형을 맞춘다", tags: ["E", "F"] },
    a2: { text: "균형이 끝날 때까지 무시한다", tags: ["I", "T"] },
  },
  {
    id: 12,
    q: "식사 균형을 맞추다가 배가 너무 고파서 참을 수 없을 때",
    a1: { text: "손에 잡히는 것부터 먹는다", tags: ["E", "P"] },
    a2: { text: "배고파도 밥·국·반찬을 고루 담는다", tags: ["I", "J"] },
  },
]

export default function MealBalanceTest() {
  const quizLogic = useQuizLogic({
    testId: "meal-balance",
    questions,
    resultPath: "/tests/meal-balance/test/result",
  })

  return (
    <QuizContainer
      currentQuestion={quizLogic.currentQuestion}
      currentQ={quizLogic.currentQ}
      selectedChoice={quizLogic.selectedChoice}
      isProcessing={quizLogic.isProcessing}
      isSaving={quizLogic.isSaving}
      progress={quizLogic.progress}
      questionsLength={quizLogic.questionsLength}
      colorClasses={getQuizColorScheme("green-emerald")}
      onChoiceSelect={quizLogic.handleChoiceSelect}
      onPrevious={quizLogic.handlePrevious}
    />
  )
}
