export class MaxHeap {
    constructor() {
        this.heap = [];
    }

    // -----------------------------
    // Compare two array-nodes lexicographically
    // Returns true if a > b
    // -----------------------------
    isGreater(a, b) {
        let n = Math.min(a.length, b.length);

        for (let i = 0; i < n; i++) {
            if (a[i] > b[i]) return true;
            if (a[i] < b[i]) return false;
        }

        // If all compared elements equal → longer array considered greater
        return a.length > b.length;
    }

    // -----------------------------
    // Swap utility
    // -----------------------------
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    // -----------------------------
    // Push a new node
    // -----------------------------
    push(value) {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }

    // -----------------------------
    // Move node upward
    // -----------------------------
    heapifyUp(index) {
        while (index > 0) {
            let parent = Math.floor((index - 1) / 2);

            if (this.isGreater(this.heap[index], this.heap[parent])) {
                this.swap(index, parent);
                index = parent;
            } else break;
        }
    }

    // -----------------------------
    // Pop the maximum node
    // -----------------------------
    pop() {
        if (this.heap.length === 0) return null;

        // Max element
        const max = this.heap[0];

        // Move last element to root
        this.heap[0] = this.heap[this.heap.length - 1];
        this.heap.pop();

        // Fix heap
        this.heapifyDown(0);

        return max;
    }

    // -----------------------------
    // Move node downward
    // -----------------------------
    heapifyDown(index) {
        let n = this.heap.length;

        while (true) {
            let left = 2 * index + 1;
            let right = 2 * index + 2;
            let largest = index;

            if (left < n && this.isGreater(this.heap[left], this.heap[largest])) {
                largest = left;
            }

            if (right < n && this.isGreater(this.heap[right], this.heap[largest])) {
                largest = right;
            }

            if (largest === index) break;

            this.swap(index, largest);
            index = largest;
        }
    }

    // -----------------------------
    // Peek max
    // -----------------------------
    top() {
        return this.heap.length > 0 ? this.heap[0] : null;
    }

    // Check if empty
    isEmpty() {
        return this.heap.length === 0;
    }

    size(){
        return this.heap.length;
    }
}
