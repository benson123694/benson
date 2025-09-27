// Destructuring objects and arrays

const person = {
  name: "John",
  age: 30,
  city: "Abuja",
};

const { name, age } = person;
console.log(name, age); // John 30

const colors = ["red", "green", "blue"];
const [first, second] = colors;
console.log(first, second); // red green
