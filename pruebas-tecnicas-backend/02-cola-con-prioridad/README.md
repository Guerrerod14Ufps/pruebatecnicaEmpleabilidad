# Ejercicio 2 — Cola de clientes con prioridad

Implementación de `CustomerQueue` para gestionar la atención de clientes según prioridad y orden de llegada.

## API

```typescript
class CustomerQueue {
  enqueue(name: string, priority: number): void;
  dequeue(): string | null;
}
```

- **Prioridad**: número más bajo = mayor urgencia (`1` = VIP, `2` = Preferencial, `3` = Regular).
- **Misma prioridad**: se respeta FIFO (orden de llegada).
- **Cola vacía**: `dequeue()` devuelve `null`.

## Ejemplo

```typescript
import { CustomerQueue } from './src/CustomerQueue';

const cq = new CustomerQueue();
cq.enqueue('Alice', 3);
cq.enqueue('Bob', 2);
cq.enqueue('Charlie', 1);
cq.enqueue('Dave', 2);

console.log(cq.dequeue()); // "Charlie"
console.log(cq.dequeue()); // "Bob"
console.log(cq.dequeue()); // "Dave"
console.log(cq.dequeue()); // "Alice"
console.log(cq.dequeue()); // null
```

## Solución

- Se usa un `Map<number, string[]>`: cada prioridad tiene su propia cola FIFO (array con `push` / `shift`).
- En `dequeue()` se ordenan las prioridades activas de menor a mayor y se extrae el primer cliente de la cola no vacía.
- Las colas vacías se eliminan del mapa para no iterar niveles sin clientes.

No se usan bibliotecas externas de colas o heaps; la estructura se implementa desde cero.

## Complejidad

| Operación | Complejidad |
|-----------|-------------|
| `enqueue` | O(1) amortizado |
| `dequeue` | O(P log P), donde P = cantidad de niveles de prioridad distintos con clientes en cola |
| Espacio | O(N), donde N = número de clientes en cola |

Con pocas prioridades distintas (p. ej. 1, 2, 3), el coste de `dequeue` es prácticamente constante.

## Ejecución

```bash
npm install
npm test
npm run build
```

## Estructura

```
src/
  CustomerQueue.ts   # Implementación de la cola
  index.ts           # Exportaciones
__tests__/
  CustomerQueue.test.ts
```
