import { Skeleton } from "@/components/ui/skeleton"

// 이 loading.tsx는 /tests 목록뿐 아니라 /tests 아래 모든 퀴즈 페이지가 서버에서
// 렌더링되는 동안에도 먼저 HTML로 나간다. 그래서 제목·본문 문구를 넣으면 모든
// 퀴즈 페이지 HTML 맨 앞에 "성격 테스트 모음" h1과 목록용 문구가 함께 실린다.
// 화면 모양만 잡는 스켈레톤으로 두고, 문구는 각 페이지 본문에만 둔다.
export default function Loading() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-cyan-50"
      role="status"
      aria-busy="true"
      aria-label="불러오는 중"
    >
      <section className="relative overflow-hidden pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
          <Skeleton className="h-11 w-44 rounded-full" />
          <Skeleton className="h-14 w-full max-w-xl rounded-lg md:h-20" />
          <Skeleton className="h-6 w-full max-w-3xl rounded" />
          <Skeleton className="h-6 w-2/3 max-w-2xl rounded" />
        </div>
      </section>

      <section className="px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8">
            <Skeleton className="mb-3 h-8 w-64 rounded" />
            <Skeleton className="mb-5 h-5 w-full rounded" />
            <div className="flex flex-col gap-6">
              <Skeleton className="h-12 w-full rounded-full" />
              <div className="border-t pt-4 space-y-3">
                <Skeleton className="h-5 w-24 rounded" />
                <div className="flex gap-2 overflow-hidden">
                  {[...Array(6)].map((_, i) => (
                    <Skeleton key={i} className="h-10 w-20 rounded-full flex-shrink-0" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 space-y-2">
            <Skeleton className="h-8 w-72 rounded" />
            <Skeleton className="h-5 w-full max-w-3xl rounded" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white/90 backdrop-blur-sm rounded-xl border p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <Skeleton className="h-14 w-14 rounded-2xl" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-7 w-3/4 rounded" />
                  <Skeleton className="h-4 w-full rounded" />
                  <Skeleton className="h-4 w-2/3 rounded" />
                </div>
                <div className="pt-4 border-t flex justify-between items-center">
                  <div className="flex gap-3">
                    <Skeleton className="h-4 w-12 rounded" />
                    <Skeleton className="h-4 w-12 rounded" />
                  </div>
                  <Skeleton className="h-9 w-24 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
