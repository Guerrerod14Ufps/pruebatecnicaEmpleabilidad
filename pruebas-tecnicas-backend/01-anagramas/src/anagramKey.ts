/**
 * Genera una clave canónica para agrupar anagramas.
 * Dos palabras son anagramas si y solo si comparten la misma clave.
 */
export function anagramKey(word: string): string {
  return word.split('').sort().join('');
}
