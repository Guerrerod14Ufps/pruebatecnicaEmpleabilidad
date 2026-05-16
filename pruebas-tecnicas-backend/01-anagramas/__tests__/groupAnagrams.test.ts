import { groupAnagrams } from '../src/groupAnagrams';

describe('groupAnagrams', () => {
  it('agrupa palabras que son anagramas', () => {
    const input = ['amor', 'roma', 'mora', 'perro', 'coche', 'ochec'];
    const result = groupAnagrams(input);

    expect(result).toHaveLength(3);
    expect(result).toEqual(
      expect.arrayContaining([
        ['amor', 'roma', 'mora'],
        ['perro'],
        ['coche', 'ochec'],
      ]),
    );
  });

  it('devuelve un grupo por palabra cuando no hay anagramas', () => {
    const input = ['sol', 'luna', 'mar'];
    const result = groupAnagrams(input);

    expect(result).toHaveLength(3);
    expect(result).toEqual([['sol'], ['luna'], ['mar']]);
  });

  it('maneja array vacío', () => {
    expect(groupAnagrams([])).toEqual([]);
  });

  it('agrupa palabras repetidas en el mismo grupo', () => {
    const result = groupAnagrams(['amor', 'amor', 'roma']);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(['amor', 'amor', 'roma']);
  });
});
