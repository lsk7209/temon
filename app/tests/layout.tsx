import type { ReactNode } from "react";

// 이 레이아웃은 /tests 아래 모든 페이지를 감싼다. 여기에 metadata를 두면
// 자체 metadata가 없는 하위 페이지가 /tests의 제목과 canonical을 그대로
// 물려받으므로 두지 않는다. 목록 페이지 metadata는 app/tests/page.tsx에 있다.
export default function TestsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
