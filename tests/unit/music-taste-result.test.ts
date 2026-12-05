import { describe, expect, it } from "vitest"
import { readMusicTasteResultType } from "@/lib/music-taste-result"

const catalogue = { ENFP: {}, ISTJ: {} }
const resultType = (query: string) =>
  readMusicTasteResultType(catalogue, new URLSearchParams(query))

describe("music taste result links", () => {
  it("preserves valid quiz and share links", () => {
    expect(resultType("type=ENFP")).toBe("ENFP")
    expect(resultType("type=ISTJ&id=saved")).toBe("ISTJ")
  })

  it.each(["", "id=saved", "type=", "type=unknown", "type=constructor", "type=__proto__", "type=ENFP&type=ISTJ"])(
    "rejects unresolved result links (%s)",
    (query) => expect(resultType(query)).toBeNull(),
  )
})
