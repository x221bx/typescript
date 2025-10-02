class Counter {
    counter: number;

    constructor() {
        this.counter = 0;
    }

    increase(): void {
        this.counter++;
        this.updateUI();
    }

    decrease(): void {
        if (this.counter > 0) {
            this.counter--;
        }
        this.updateUI();
    }

    reset(): void {
        this.counter = 0;
        this.updateUI();
    }

    // method to update the DOM
    updateUI(): void {
        const display = document.getElementById("counterValue");
        if (display) {
            display.textContent = `Counter: ${this.counter}`;
        }
    }
}

// create instance
const myCounter = new Counter();

// attach event listeners
document.getElementById("increaseBtn")?.addEventListener("click", () => myCounter.increase());
document.getElementById("decreaseBtn")?.addEventListener("click", () => myCounter.decrease());
document.getElementById("resetBtn")?.addEventListener("click", () => myCounter.reset());

// show initial value
myCounter.updateUI();
