import { anagramKey } from './anagramKey';

/**
 * Agrupa palabras que son anagramas entre sí.
 */
export function groupAnagrams(words: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of words) {
    const key = anagramKey(word);
    const existing = groups.get(key);

    if (existing) {
      existing.push(word);
    } else {
      groups.set(key, [word]);
    }
  }

  return Array.from(groups.values());
}
