"use strict";
var _a, _b, _c;
class Counter {
    constructor() {
        this.counter = 0;
    }
    increase() {
        this.counter++;
        this.updateUI();
    }
    decrease() {
        if (this.counter > 0) {
            this.counter--;
        }
        this.updateUI();
    }
    reset() {
        this.counter = 0;
        this.updateUI();
    }
    // method to update the DOM
    updateUI() {
        const display = document.getElementById("counterValue");
        if (display) {
            display.textContent = `Counter: ${this.counter}`;
        }
    }
}
// create instance
const myCounter = new Counter();
// attach event listeners
(_a = document.getElementById("increaseBtn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => myCounter.increase());
(_b = document.getElementById("decreaseBtn")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => myCounter.decrease());
(_c = document.getElementById("resetBtn")) === null || _c === void 0 ? void 0 : _c.addEventListener("click", () => myCounter.reset());
// show initial value
myCounter.updateUI();
//# sourceMappingURL=Counter.js.map