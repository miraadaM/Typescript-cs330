// Person class
class Person {
    // Instance variables
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    // Object methods
    introduce(): string {
        return `My name is ${this.name}.`;
    }

    toString(): string {
        return `${this.name}, age ${this.age}`;
    }
}

// Student class that inherits from Person
class Student extends Person {

    major: string;

    constructor(name: string, age: number, major: string) {
        super(name, age);
        this.major = major;
    }

    study(): string {
        return `I am studying ${this.major}.`;
    }

    // override an inherited method
    override introduce(): string {
        return `My name is ${this.name} and I am a student.`;
    }
}

// instantiate both types of objects
const person = new Person("Anna", 25);
const student = new Student("Emma", 19, "Computer Science");

console.log(person.introduce());
console.log(person.toString());

console.log(student.introduce());
console.log(student.study());
console.log(student.toString());

person.age = 26;
student.major = "Mathematics";

console.log(person.age);
console.log(student.major);
