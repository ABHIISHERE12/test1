function createCounter() {
  let count = 0; // private variable (not directly accessible)

  return {
    increment: function () {
      count++;
      return count;
    },
  };
}

const counter = createCounter();

console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
