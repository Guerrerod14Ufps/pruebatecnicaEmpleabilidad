import { CustomerQueue } from '../src/CustomerQueue';

describe('CustomerQueue', () => {
  it('atiende por prioridad y FIFO dentro de la misma prioridad', () => {
    const cq = new CustomerQueue();

    cq.enqueue('Alice', 3);
    cq.enqueue('Bob', 2);
    cq.enqueue('Charlie', 1);
    cq.enqueue('Dave', 2);

    expect(cq.dequeue()).toBe('Charlie');
    expect(cq.dequeue()).toBe('Bob');
    expect(cq.dequeue()).toBe('Dave');
    expect(cq.dequeue()).toBe('Alice');
    expect(cq.dequeue()).toBeNull();
  });

  it('retorna null cuando la cola está vacía', () => {
    const cq = new CustomerQueue();

    expect(cq.dequeue()).toBeNull();
  });

  it('respeta FIFO con una sola prioridad', () => {
    const cq = new CustomerQueue();

    cq.enqueue('Ana', 2);
    cq.enqueue('Luis', 2);
    cq.enqueue('María', 2);

    expect(cq.dequeue()).toBe('Ana');
    expect(cq.dequeue()).toBe('Luis');
    expect(cq.dequeue()).toBe('María');
  });

  it('atiende VIP antes que clientes regulares añadidos después', () => {
    const cq = new CustomerQueue();

    cq.enqueue('Regular1', 3);
    cq.enqueue('VIP', 1);
    cq.enqueue('Regular2', 3);

    expect(cq.dequeue()).toBe('VIP');
    expect(cq.dequeue()).toBe('Regular1');
    expect(cq.dequeue()).toBe('Regular2');
  });
});
