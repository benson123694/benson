// Example of a class in JavaScript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hi, my name is ${this.name} and I'm ${this.age} years old
      .`);
  }
}

const person1 = new Person("Elliott", 30);
person1.greet();
