/**
 * Cola de clientes con prioridad.
 * Menor número de prioridad = atención más urgente (1 = VIP).
 * Misma prioridad: orden FIFO (primero en entrar, primero en salir).
 */
export class CustomerQueue {
  /** Mapa: prioridad -> cola FIFO de nombres en esa prioridad */
  private readonly queuesByPriority = new Map<number, string[]>();

  enqueue(name: string, priority: number): void {
    let queue = this.queuesByPriority.get(priority);

    if (!queue) {
      queue = [];
      this.queuesByPriority.set(priority, queue);
    }

    queue.push(name);
  }

  dequeue(): string | null {
    if (this.queuesByPriority.size === 0) {
      return null;
    }

    // Prioridad más alta = número más bajo
    const sortedPriorities = Array.from(this.queuesByPriority.keys()).sort(
      (a, b) => a - b,
    );

    for (const priority of sortedPriorities) {
      const queue = this.queuesByPriority.get(priority);

      if (!queue || queue.length === 0) {
        this.queuesByPriority.delete(priority);
        continue;
      }

      const name = queue.shift()!;

      if (queue.length === 0) {
        this.queuesByPriority.delete(priority);
      }

      return name;
    }

    return null;
  }
}
