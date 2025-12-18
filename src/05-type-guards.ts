// type guards
// Type Guards - это механизмы, которые позволяют
// уточнять типы в runtime, чтобы компилятор
// понимал, с чем он работает.


// 1. typeof guard — проверка типа переменной

// Позволяет различать примитивные типы.

function processData(value: string | number) {
    if (typeof value === "string") {
      console.log("string:", value.toUpperCase());
    } else {
      console.log("number:", value.toFixed(2));
    }
  }
  
  processData("hello world");
  processData(123.456);
  
  
// 2. instanceof guard — проверка класса

// Помогает работать с классами и наследованием.
  
  class Animal {
    constructor(public name: string) {}
  }
  
  class Dog extends Animal {
    bark() {
      console.log("Woof!");
    }
  }
  
  function handleAnimal(animal: Animal) {
    if (animal instanceof Dog) {
      animal.bark();
    } else {
      console.log("Not a dog:", animal.name);
    }
  }
  
  handleAnimal(new Animal("Lion"));
  handleAnimal(new Dog("Rex"));
  
  
// 3. in operator guard — проверка наличия свойства

// Помогает различать разные структуры объектов.
  
  type Cat = { meows: boolean };
  type Bird = { flies: boolean };
  
  function checkPet(pet: Cat | Bird) {
    if ("meows" in pet) {
      console.log("Cat:", pet.meows);
    } else {
      console.log("Bird:", pet.flies);
    }
  }
  
  checkPet({ meows: true });
  checkPet({ flies: false });
  

  // 4. Custom type guard — пользовательская проверка

  // Создаём свою функцию, которая возвращает `value is SomeType`.
  // TypeScript использует эту функцию для уточнения типа.
  
  interface Fish {
    swim(): void;
  }
  
  interface Human {
    talk(): void;
  }
  
  function isFish(pet: Fish | Human): pet is Fish {
    return (pet as Fish).swim !== undefined;
  }
  
  function interact(pet: Fish | Human) {
    if (isFish(pet)) {
      pet.swim();
    } else {
      pet.talk();
    }
  }
  
  const nemo: Fish = {
    swim() {
      console.log("Fish swims");
    }
  };
  
  const person: Human = {
    talk() {
      console.log("Human talks");
    }
  };
  
  interact(nemo);
  interact(person);
  
  
  // 5. Exhaustive checking с never

  // Паттерн для проверки, что все варианты union-типа обработаны.
  // Если добавить новый вариант и не обработать, TypeScript покажет ошибку.
  
  type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "square"; sideLength: number };
  
  function area(shape: Shape): number {
    switch (shape.kind) {
      case "circle":
        return Math.PI * shape.radius ** 2;
      case "square":
        return shape.sideLength ** 2;
      default:
        // Если добавится новый kind и не обработать в case,
        // TypeScript сообщит об ошибке
        const _exhaustiveCheck: never = shape;
        return _exhaustiveCheck;
    }
  }
  
  console.log("Circle area:", area({ kind: "circle", radius: 5 }));
  console.log("Square area:", area({ kind: "square", sideLength: 4 }));
  
// Вывод

// Type Guards помогают:
// Уточнять типы во время выполнения
// Делать работу с union-типами безопасной
// Избегать ошибок обращения к свойствам

// typeof - для примитивных типов
// instanceof - для классов
// in - для проверки свойств объектов
// Пользовательские guards - для сложных проверок

// Exhaustive checking с never - паттерн для проверки
// обработки всех вариантов union-типа.
  
export {};
  