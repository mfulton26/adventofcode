export default class BinaryHeap<T> {
  #values: T[] = [];
  #compare: (a: T, b: T) => number;

  constructor(compare: (a: T, b: T) => number) {
    this.#compare = compare;
  }

  get size() {
    return this.#values.length;
  }

  get length() {
    return this.#values.length;
  }

  peek() {
    return this.#values[0];
  }

  push(value: T) {
    let index = this.#values.length;
    this.#values.push(value);
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      const parent = this.#values[parentIndex];
      if (this.#compare(value, parent) >= 0) break;
      this.#values[index] = parent;
      index = parentIndex;
    }
    this.#values[index] = value;
  }

  pop() {
    if (this.#values.length === 0) return undefined;
    const first = this.#values[0];
    if (this.#values.length === 1) {
      this.#values.pop();
      return first;
    }

    this.#values[0] = this.#values.pop()!;
    this.siftDown(0);
    return first;
  }

  *drain() {
    while (this.#values.length > 0) yield this.pop()!;
  }

  private siftDown(startIndex: number) {
    let index = startIndex;
    while (true) {
      const leftIndex = index * 2 + 1;
      const rightIndex = leftIndex + 1;
      let firstIndex = index;

      if (
        leftIndex < this.#values.length &&
        this.#compare(this.#values[leftIndex], this.#values[firstIndex]) < 0
      ) {
        firstIndex = leftIndex;
      }
      if (
        rightIndex < this.#values.length &&
        this.#compare(this.#values[rightIndex], this.#values[firstIndex]) < 0
      ) {
        firstIndex = rightIndex;
      }
      if (firstIndex === index) return;

      [this.#values[index], this.#values[firstIndex]] = [
        this.#values[firstIndex],
        this.#values[index],
      ];
      index = firstIndex;
    }
  }

}
