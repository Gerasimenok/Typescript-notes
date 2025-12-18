// any, unknown, never - use cases, limitations

// В TypeScript существуют специальные типы, предназначенные
// для работы с динамическими или недостижимыми значениями.
 
// Рассматриваемые типы:
// any - полный отказ от типизации
// unknown - безопасная альтернатива any
// never - тип для невозможных значений
  

// any - можно всё, но небезопасно

// Тип any отключает проверку типов.
// TypeScript перестаёт анализировать код.

// Используется:
// при переходе с JavaScript
// при работе с библиотеками без типов
// как временное решение
 

let valueAny: any = 10;

valueAny = "hello";
valueAny = true;
valueAny.toUpperCase(); // TypeScript не предупреждает об ошибке

// Ошибка возможна только при запуске:
// valueAny(); // TypeError в runtime


// Недостаток any:
// TypeScript не защищает от ошибок и не помогает IDE.



// unknown 

// Тип unknown похож на any,
// но запрещает выполнять операции без проверки типа.

let valueUnknown: unknown = "Hello TypeScript";

// Ошибка компиляции:
// valueUnknown.toUpperCase();

// Перед использованием unknown необходимо выполнить проверку типа.
if (typeof valueUnknown === "string") {
  valueUnknown.toUpperCase(); // Теперь TS знает, что это строка
}

// Пример функции с unknown 
function parseInput(input: string): unknown {
  return JSON.parse(input);
}

const parsedData = parseInput('{"name": "Alice"}');

// Без проверки нельзя обратиться к полям:
// parsedData.name; // Ошибка компиляции

// С проверкой — можно:
if (typeof parsedData === "object" && parsedData !== null) {
  // Теперь TS знает, что это объект
}


// Преимущество unknown:
// unknown заставляет проверять тип перед использованием.
// Это безопаснее, чем any.


// never
// Тип never представляет значения, которые никогда не происходят.

//  Используется:
//  функции, которые всегда выбрасывают ошибку
//  функции с бесконечным циклом
//  исчерпывающая проверка 

// 1. Функция, которая всегда выбрасывает ошибку
function throwError(message: string): never {
  throw new Error(message);
}

// 2. Функция, которая никогда не заканчивается
function infiniteLoop(): never {
  while (true) {
    // бесконечный цикл
  }
}

// 3. Проверка, что все варианты обработаны
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function calculateShapeArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side * shape.side;
    default:
      // Если добавить новый вид фигуры и не обработать здесь,
      // TS сообщит об ошибке
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}


// Сравнение any и unknown
// any:
// отключает типизацию,
// не требует проверок,
// опасен в долгосрочной перспективе

// unknown:
// требует явной проверки типа,
// безопасен, ошибки видны при компиляции,
// рекомендован для входящих данных


// Вывод
// any - использовать только когда совсем не знаем тип
// и не можем использовать unknown.

// unknown - использовать для данных из внешних источников:
// ввод пользователя, чтение файлов.

// never - использовать для функций, которые никогда не возвращают результат,
// и для проверки обработки всех вариантов.
