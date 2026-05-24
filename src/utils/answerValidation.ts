export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function getAcceptedAnswers(english: string): string[] {
  return english
    .split(/\s*\/\s*/)
    .map((part) => normalizeAnswer(part))
    .filter(Boolean)
}

export function isAnswerCorrect(input: string, english: string): boolean {
  const normalized = normalizeAnswer(input)
  if (!normalized) return false
  return getAcceptedAnswers(english).some(
    (answer) =>
      normalized === answer ||
      normalized.includes(answer) ||
      answer.includes(normalized),
  )
}
