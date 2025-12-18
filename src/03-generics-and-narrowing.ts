// generics, narrowing Type, default values

// Generics позволяют писать функции и компоненты,
// которые работают с разными типами, но сохраняют типизацию.

// Type narrowing (сужение типа) помогает TypeScript понимать,
// с каким конкретным типом мы работаем внутри функции.


// Generics

// Простейший пример generic-функции:
function identity<T>(value: T): T {
  return value;
}
  
  identity<number>(42);       // Работает с числами
  identity<string>("Hello");  // Работает со строками
  // identity<string>(42);    // Ошибка: передаём число, а ожидаем строку
  
  // Преимущество: одна функция работает с разными типами,
  // но TypeScript помнит, какой тип мы использовали.
  
  
  // Generics с массивами

  // Функция, которая возвращает первый элемент массива:
  function getFirstElement<T>(items: T[]): T | undefined {
    return items[0];
  }
  
  getFirstElement([1, 2, 3]);
  getFirstElement(["a", "b", "c"]);
  
  
  // Ограничения generics 

  //  Иногда необходимо ограничить допустимые типы.
  //  Например, работа с объектами, у которых есть length:

  interface HasLength {
    length: number;
  }
  
  function logLength<T extends HasLength>(value: T): T {
    console.log(value.length);
    return value;
  }
  
  logLength("hello");    // У строки есть length
  logLength([1, 2, 3]);  // У массива есть length
  // logLength(123);     // Ошибка: у числа нет length
  
  
  // Значения по умолчанию в generics

  // Можно указать тип по умолчанию для generic:
  
  function wrapValue<T = string>(value: T): T {
    return value;
  }
  
  wrapValue("default string");  // T = string (по умолчанию)
  wrapValue<number>(100);       // T = number (явно указали)
  
  
  // Type narrowing

  // Type narrowing - процесс уточнения типа на основе проверок в коде.
  
  // 1. typeof narrowing - проверка типа переменной:
  function printValue(value: string | number): void {
    if (typeof value === "string") {
      // value: string
      console.log(value.toUpperCase());
    } else {
      // value: number
      console.log(value.toFixed(2));
    }
  }
  
  printValue("hello");
  printValue(42);
  
  // 2. truthy/falsy narrowing - проверка на существование:
  function printLength(value?: string): void {
    if (value) {
      console.log(value.length);
    }
  }
  
  printLength("TypeScript");
  printLength();
  
  // 3. in operator narrowing - проверка наличия свойства:
  type Admin = {
    role: "admin";
    permissions: string[];
  };
  
  type User = {
    role: "user";
    email: string;
  };
  
  function printRoleInfo(person: Admin | User): void {
    if ("permissions" in person) {
      // person: Admin
      console.log(person.permissions);
    } else {
      // person: User
      console.log(person.email);
    }
  }
  
  printRoleInfo({
    role: "admin",
    permissions: ["read", "write"],
  });
  
  printRoleInfo({
    role: "user",
    email: "user@example.com",
  });
  
  // 4. instanceof narrowing - проверка класса:
  function printDate(value: Date | string): void {
    if (value instanceof Date) {
      // value: Date
      console.log(value.toISOString());
    } else {
      // value: string
      console.log(value);
    }
  }
  
  printDate(new Date());
  printDate("2024-01-01");
  
  // Совмещение generics и narrowing

  // Generic-функция может использовать narrowing:
  function processValue<T>(value: T): void {
    if (typeof value === "string") {
      console.log(value.toUpperCase());
    }
    // Для других типов нужны дополнительные проверки
  }
  
  processValue("generic string");
  processValue(123);

// Вывод
// Generics:
// Позволяют писать универсальный код
// Сохраняют информацию о типах
// Можно ограничивать допустимые типы (extends)
// Можно задавать значения по умолчанию

// Type narrowing:
// Помогает TS понимать конкретный тип
// Делает работу с union-типами безопасной
// Есть несколько способов: typeof, in, instanceof, truthy проверки
  
export {};
