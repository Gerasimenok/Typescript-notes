// access modifiers
// Access modifiers управляют доступом к свойствам
// и методам классов.

// TypeScript поддерживает:
// public (доступен везде)
// protected (только внутри класса и наследников)
// private (только внутри класса)


// public — доступен везде

// public — модификатор по умолчанию.
// Если не указать, свойство считается public.

class User {
    public name: string;
  
    constructor(name: string) {
      this.name = name;
    }
  
    public greet(): void {
      console.log(`Hello, my name is ${this.name}`);
    }
  }
  
  const user = new User("Alice");
  user.greet();
  console.log(user.name);
  
  
  // private — доступен только внутри класса

  // private свойства нельзя использовать
  // вне класса или в наследниках.

  
  class BankAccount {
    private balance: number;
  
    constructor(initialBalance: number) {
      this.balance = initialBalance;
    }
  
    public deposit(amount: number): void {
      this.balance += amount;
    }
  
    public getBalance(): number {
      return this.balance;
    }
  }
  
  const account = new BankAccount(100);
  account.deposit(50);
  console.log("Balance:", account.getBalance());
  
  // console.log(account.balance); // Ошибка: нельзя получить доступ к private свойству
  
  
  // protected — доступен в классе и наследниках

  // protected свойства можно использовать
  // внутри класса и в классах-наследниках,
  // но не извне.
  
  class Animal {
    protected name: string;
  
    constructor(name: string) {
      this.name = name;
    }
  }
  
  class Dog extends Animal {
    public bark(): void {
      console.log(`${this.name} says: woof!`); // Можно: name protected
    }
  }
  
  const dog = new Dog("Buddy");
  dog.bark();
  
  // console.log(dog.name); // Ошибка: нельзя получить доступ к protected свойству извне
  
  
  // Сравнение private и protected

  // private — только внутри своего класса.
  // protected — внутри своего класса и наследников.

  class BaseLogger {
    protected format(message: string): string {
      return `[LOG]: ${message}`;
    }
  }
  
  class AppLogger extends BaseLogger {
    public log(message: string): void {
      console.log(this.format(message)); // Можно: format protected
    }
  }
  
  const logger = new AppLogger();
  logger.log("Application started");
  
  
  // readonly с модификаторами доступа

  // readonly запрещает изменение значения
  // после инициализации.
  
  class Config {
    public readonly env: string;
    protected readonly version: number;
  
    constructor(env: string, version: number) {
      this.env = env;
      this.version = version;
    }
  }
  
  class AppConfig extends Config {
    public printVersion(): void {
      console.log("Version:", this.version); // Можно: version protected readonly
    }
  }
  
  const config = new AppConfig("production", 1);
  console.log("Environment:", config.env);
  config.printVersion();
  
  // config.env = "development"; // Ошибка: readonly
  
  
// Вывод

// Access modifiers помогают:
// Скрывать внутреннюю реализацию (инкапсуляция)
// Защищать данные от неправильного использования
// Делать код более понятным

// public - доступен везде (по умолчанию).
// protected - доступен в классе и наследниках.
// private - доступен только в своём классе.
// readonly - запрещает изменение значения.

// Используются для создания надёжных
// объектно-ориентированных систем в TS.

export {};
