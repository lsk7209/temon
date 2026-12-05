const PROSE_KEYS = ["intro", "whyItMatters", "limitations"];

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

function distinct(values) {
  const keys = values.map(normalize);
  return keys.every(Boolean) && new Set(keys).size === keys.length;
}

function repeatedProse(values) {
  const pieces = values.flatMap((value) =>
    value.replace(/([.!?。！？])(?=\S)/gu, "$1\n")
      .split(/[\n.!?。！？]+/u).map(normalize).filter((s) => s.length >= 12),
  );
  const counts = new Map();
  for (const text of pieces) counts.set(text, (counts.get(text) ?? 0) + 1);
  const repeated = [...counts].reduce((sum, [text, count]) => sum + text.length * (count - 1), 0);
  const total = pieces.reduce((sum, text) => sum + text.length, 0);
  return total > 0 && repeated / total >= 0.25;
}

const isText = (value) => typeof value === "string" && Boolean(value.trim());
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/** Cheap structural checks for a reviewable draft; never an editorial or indexability decision. */
export function verifyQualityGate(content) {
  const shape = isRecord(content) &&
    PROSE_KEYS.every((key) => isText(content[key])) &&
    Array.isArray(content.useCases) && content.useCases.every(isText) &&
    Array.isArray(content.extraFaqs) &&
    content.extraFaqs.every((faq) => isRecord(faq) && isText(faq.question) && isText(faq.answer));

  if (!shape) return { allPassed: false, checks: { shape: false, totalLength: 0 } };

  const prose = PROSE_KEYS.map((key) => content[key].trim());
  const faqQuestions = content.extraFaqs.map(({ question }) => question.trim());
  const faqAnswers = content.extraFaqs.map(({ answer }) => answer.trim());
  const useCases = content.useCases.map((value) => value.trim());
  const fields = [...prose, ...useCases, ...faqQuestions, ...faqAnswers];
  const totalLength = fields.reduce((count, value) => count + value.length, 0);
  const checks = {
    shape: true,
    lengthPassed: totalLength >= 800,
    proseMinLength: prose.every((value) => value.length >= 150),
    useCasesCount: useCases.length >= 3,
    faqsCount: faqQuestions.length >= 2,
    distinctProse: distinct(prose),
    distinctUseCases: distinct(useCases),
    distinctFaqQuestions: distinct(faqQuestions),
    distinctFaqAnswers: distinct(faqAnswers),
    noRepeatedProse: !repeatedProse(prose),
    noSpamWords: !/100%|완벽한 보장|반드시 맞춤|무조건/i.test(fields.join(" ")),
    totalLength,
  };
  return {
    allPassed: Object.entries(checks).every(([key, value]) => key === "totalLength" || value === true),
    checks,
  };
}
