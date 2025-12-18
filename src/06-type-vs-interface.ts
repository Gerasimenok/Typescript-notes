// type vs interface
// В TypeScript существуют два способа
// описывать формы данных: type и interface.


// Общее между type и interface

// И type, и interface могут описывать объекты.

interface IUser {
    id: number;
    name: string;
  }
  
  type TUser = {
    id: number;
    name: string;
  };
  
  const user1: IUser = { id: 1, name: "Alice" };
  const user2: TUser = { id: 2, name: "Bob" };
  
  console.log(user1, user2);
  

  // Расширение 

  // Interface расширяется через extends:
  
  interface BaseEntity {
    id: number;
  }
  
  interface AdminUser extends BaseEntity {
    role: "admin";
    permissions: string[];
  }
  
  const admin: AdminUser = {
    id: 1,
    role: "admin",
    permissions: ["read", "write"],
  };
  
  console.log("Admin:", admin);
  
  // Type расширяется через пересечение (&):
  
  type BaseEntityType = {
    id: number;
  };
  
  type RegularUser = BaseEntityType & {
    role: "user";
    email: string;
  };
  
  const regularUser: RegularUser = {
    id: 2,
    role: "user",
    email: "user@example.com",
  };
  
  console.log("User:", regularUser);
  

  // Объединения (union types)

  // type может описывать union, interface - нет.
  
  type Status = "loading" | "success" | "error";
  
  function printStatus(status: Status) {
    console.log("Status:", status);
  }
  
  printStatus("loading");
  printStatus("success");
  

  // Declaration merging (только interface)

  // Interface поддерживает declaration merging:
  // несколько объявлений объединяются автоматически.
  
  interface Config {
    apiUrl: string;
  }
  
  interface Config {
    timeout: number;
  }
  
  const appConfig: Config = {
    apiUrl: "https://api.example.com",
    timeout: 5000,
  };
  
  console.log("Config:", appConfig);
  
  // type НЕ поддерживает declaration merging.
  // Повторное объявление type вызовет ошибку.
  
  /*
  type Settings = {
    theme: string;
  };
  
  type Settings = {
    language: string;
  }; // Ошибка
  */
  

  // Использование с классами

  // Interface чаще используется для описания контрактов классов.
  
  interface Serializable {
    serialize(): string;
  }
  
  class UserModel implements Serializable {
    constructor(private name: string) {}
  
    serialize(): string {
      return JSON.stringify({ name: this.name });
    }
  }
  
  const model = new UserModel("Charlie");
  console.log("Serialized:", model.serialize());
  

  // type может описывать не только объекты

  // type более универсален:
  // primitives
  // unions
  // tuples
  // mapped types
  
  type ID = string | number; // union
  type Point = [number, number]; // tuple
  
  const userId: ID = 123;
  const point: Point = [10, 20];
  
  console.log("ID:", userId);
  console.log("Point:", point);
  

// Когда что использовать

// interface, когда:
// описываем объект
// работаем с классами
// нужен declaration merging
// пишем публичный API

// type, когда:
// нужны union или intersection типы
// работаем с примитивами, tuples
// используем utility types
// создаём сложные типовые выражения

  
// Вывод

// interface:
// читаемый, понятный синтаксис
// поддерживает extends
// есть declaration merging
// подходит для классов и объектов

// type:
// более универсальный
// поддерживает union, intersection
// может описывать примитивы, tuples
// лучше для сложной типизации
  
export {};
  