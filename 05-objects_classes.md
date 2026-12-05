## Does TypeScript support objects?
Yes, TypeScript supports objects and object-oriented programming. Objects can be created using object literals or classes. Classes allow programmers to define instance variables, constructors, and methods.

The 'new' keyword is used to create an instance of a class.

## Does TypeScript have standard object methods?
Yes. TypeScript inherits standard object methods from JavaScript, including:
- toString() — returns a string representation of an object.
- valueOf() — returns the object's primitive value when applicable.
- hasOwnProperty() — checks whether an object has a particular property of its own.
Programmers can override toString() to provide more meaningful information about an object.

```typescript
toString(): string {
    return `${this.name}, age ${this.age}`;
}
```

## How does inheritance work?
It works using the ```extends``` keyword. A child class inherits accessible properties and methods from its parent class.
```typescript
class Student extends Person {
    major: string;
    constructor(name: string, age: number, major: string) {
        super(name, age);
        this.major = major;
    }
}
```

The super() function calls the parent class's constructor. TypeScript does not support multiple class inheritance. However, a class can implement multiple interfaces.

## How does TypeScript deal with method overloading and overriding?
- **Method overriding**:
```typescript
  override introduce(): string {
    return `My name is ${this.name} and I am a student.`;
}
```
- Method overloading allows multiple method signatures with different parameter types or numbers of parameters. However, TypeScript requires a single implementation:
```typescript
  class Printer {
    print(value: string): void;
    print(value: number): void;

    print(value: string | number): void {
        console.log(value);
    }
}

const printer = new Printer();

printer.print("Hello");
printer.print(10);
```

**Another important thing is that** TypeScript uses JavaScript's prototype-based inheritance at runtime. Most TypeScript-specific type 
restrictions are checked during compilation rather than at runtime.

## **References**

- **TypeScript Tutorial. (2026, September 22). TypeScript inheritance** [link](https://www.typescripttutorial.net/typescript-tutorial/typescript-inheritance/)
