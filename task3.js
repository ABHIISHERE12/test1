const arr = [1, 2, 3, 4, 5];
const newarr = arr.map((num) => (num % 2 == 0 ? num * num : num));
console.log(newarr);
