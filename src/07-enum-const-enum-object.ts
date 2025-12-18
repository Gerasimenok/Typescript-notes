// enum/const enum/object
// В TypeScript существует несколько способов
// описывать набор фиксированных значений:
// enum
// const enum
// object + as const


// enum - набор значений с runtime-представлением

// enum создаёт объект, который существует во время выполнения.

enum UserRole {
    Admin,
    User,
    Guest,
  }
  
  function printUserRole(role: UserRole): void {
    console.log("User role:", role, UserRole[role]);
  }
  
  printUserRole(UserRole.Admin);
  printUserRole(UserRole.User);
  
  // Скомпилированный JS-код содержит объект UserRole,
  // который существует во время выполнения.

  
  // String enum - enum со строковыми значениями

  // Более предсказуем, чем числовой enum, так как значения явно заданы.
  
  enum Status {
    Loading = "LOADING",
    Success = "SUCCESS",
    Error = "ERROR",
  }
  
  function printStatus(status: Status): void {
    console.log("Status:", status);
  }
  
  printStatus(Status.Loading);
  printStatus(Status.Success);
  

  // const enum - enum, который удаляется при компиляции

  // Значения подставляются напрямую в код, нет runtime-объекта.
  
  const enum Direction {
    Up,
    Down,
    Left,
    Right,
  }
  
  function move(direction: Direction): void {
    console.log("Move:", direction);
  }
  
  move(Direction.Up);
  move(Direction.Left);
  
  // В скомпилированном JS нет объекта Direction,
  // только числа: move(0), move(2).

  // const enum не поддерживается в некоторых инструментах (Babel, isolatedModules).
  

  // object + as const — альтернатива enum

  // Обычный объект с const assertion.
  
  const HttpStatus = {
    Ok: 200,
    BadRequest: 400,
    Unauthorized: 401,
    NotFound: 404,
  } as const;
  
  // Тип для значений объекта:
  type HttpStatusCode = typeof HttpStatus[keyof typeof HttpStatus];
  
  function handleResponse(status: HttpStatusCode): void {
    console.log("HTTP status:", status);
  }
  
  handleResponse(HttpStatus.Ok);
  handleResponse(HttpStatus.NotFound);
  

  // Union types вместо enum

  // Для строковых значений часто используют union types.
  
  type Theme = "light" | "dark";
  
  function setTheme(theme: Theme): void {
    console.log("Theme set to:", theme);
  }
  
  setTheme("light");
  setTheme("dark");
  // setTheme("blue"); // Ошибка компиляции
  
// Сравнение подходов
// enum:
// + Есть в runtime (можно использовать UserRole[role])
// - Дополнительный код в JavaScript

// const enum:
// + Нет runtime-кода (оптимизация)
// - Ограничения поддержки в инструментах

// object + as const:
// + Безопасно и гибко
// + Работает с tree-shaking (удаление неиспользуемого кода)
// - Нет удобного reverse mapping (как UserRole[0])

// union types:
// + Просто и понятно для строк
// - Нет runtime-представления
 

// Вывод

// Какой подход выбрать:

// enum - если нужен объект во время выполнения
// и reverse mapping (преобразование значения в имя).

// const enum - если важна производительность
// и окружение поддерживает const enum.

// object + as const - в современных проектах,
// особенно для констант API, конфигураций.

// union types - для простых строковых значений,
// когда не нужен runtime-объект.
  
export {};
  