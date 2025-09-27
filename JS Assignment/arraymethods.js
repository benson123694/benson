// Common array methods

const numbers = [1, 2, 3, 4, 5];

// map - transform each element
const doubled = numbers.map((num) => num * 2);

// filter - keep only even numbers
const evens = numbers.filter((num) => num % 2 === 0);

// reduce - sum of all numbers
const total = numbers.reduce((acc, num) => acc + num, 0);

console.log(doubled); // [2,4,6,8,10]
console.log(evens); // [2,4]
console.log(total); // 15
