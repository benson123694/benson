// Spread operator examples

// Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const combined = [...arr1, ...arr2];

console.log(combined); // [1,2,3,4,5]

// Objects
const person = { name: "Jane", age: 22 };
const updated = { ...person, city: "Lagos" };

console.log(updated);
