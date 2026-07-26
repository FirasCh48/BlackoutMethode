export interface Token {
  index: number;
  value: string;
  isWord: boolean;
}

/**
 * Splits raw text into tokens of three kinds: words, punctuation and whitespace.
 * Only "word" tokens (containing letters or numbers) are eligible for blackout.
 */
export function tokenizeText(text: string): Token[] {
  const matches = text.match(/[\p{L}\p{N}][\p{L}\p{N}''-]*|[^\p{L}\p{N}\s]+|\s+/gu) ?? [];
  return matches.map((value, index) => ({
    index,
    value,
    isWord: /[\p{L}\p{N}]/u.test(value),
  }));
}

/**
 * Builds a stable, randomized reveal order for word tokens so that increasing the
 * blackout percentage always keeps previously hidden words hidden (monotonic growth).
 */
export function buildRedactionOrder(tokens: Token[]): number[] {
  const wordIndices = tokens.filter((t) => t.isWord).map((t) => t.index);

  // Fisher-Yates shuffle
  for (let i = wordIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [wordIndices[i], wordIndices[j]] = [wordIndices[j], wordIndices[i]];
  }
  return wordIndices;
}

export function getRedactedSet(order: number[], percent: number): Set<number> {
  const count = Math.round((order.length * percent) / 100);
  return new Set(order.slice(0, count));
}

export function blackoutBlock(word: string): string {
  return "█".repeat(Math.min(Math.max(word.length, 2), 14));
}

export function buildPlainRedactedText(tokens: Token[], redacted: Set<number>): string {
  return tokens
    .map((t) => (t.isWord && redacted.has(t.index) ? blackoutBlock(t.value) : t.value))
    .join("");
}
