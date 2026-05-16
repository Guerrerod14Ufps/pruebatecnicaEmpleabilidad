# Ejercicio 1 — Agrupador de anagramas

Agrupa un array de palabras en subarrays donde cada grupo contiene palabras que son anagramas entre sí.

## Ejemplo

```typescript
import { groupAnagrams } from './src/groupAnagrams';

const input = ['amor', 'roma', 'mora', 'perro', 'coche', 'ochec'];
const output = groupAnagrams(input);
// [["amor", "roma", "mora"], ["perro"], ["coche", "ochec"]]
```

## Solución

1. Para cada palabra se calcula una **clave canónica** ordenando sus letras (`anagramKey`).
2. Las palabras con la misma clave son anagramas y se guardan en un `Map<string, string[]>`.
3. Al final se devuelven los valores del mapa como array de grupos.

No se usan bibliotecas externas para la lógica de agrupación; solo estructuras nativas de JavaScript.

## Complejidad temporal

| Operación | Complejidad |
|-----------|-------------|
| Por palabra (clave) | O(k log k), donde k = longitud de la palabra (ordenar letras) |
| Total para n palabras | **O(n · k log k)** |
| Espacio auxiliar | O(n · k) para almacenar las palabras en el mapa |

## Ejecución

```bash
npm install
npm test
npm run build
```

## Estructura

```
src/
  anagramKey.ts      # Clave canónica por palabra
  groupAnagrams.ts   # Función principal
  index.ts           # Exportaciones
__tests__/
  groupAnagrams.test.ts
```
