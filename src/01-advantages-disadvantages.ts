//  Advantages / Disadvantages

//  Преимущества

//  1. Раннее обнаружение ошибок
//  TypeScript проверяет типы до выполнения программы,
//  что позволяет находить ошибки ещё на этапе разработки.

function calculateArea(width: number, height: number): number {
    return width * height;
  }
  
  // Ошибка компиляции:
  // calculateArea("10", "20");
  // Раньше в JS это сработало бы как "10" * "20" = 200
  
  // Сравнение с JS:
  
  // JS пример (без типизации)
  // В TypeScript вызовется ошибка,
  // так как параметры имеют неявный тип any.

  // function jsMultiply(a, b) {
  //   return a * b;
  // }

  
  // jsMultiply("10", "20"); // 200
  
  // TypeScript ошибка обнаруживается на этапе компиляции
  function tsMultiply(a: number, b: number): number {
    return a * b;
  }
  
  // tsMultiply("10", "20"); // Ошибка компиляции
  
  
  // 2. Код сам себя объясняет
  // Типы описывают структуру данных и служат встроенной документацией.
  
  interface Order {
    id: number;
    customerName: string;
    amount: number;
    status: "pending" | "paid" | "shipped" | "delivered";
  }
  
  function processOrder(order: Order): void {
    console.log(`Processing order #${order.id} for ${order.customerName}`);
  }
  
  // Глядя на интерфейс Order, понятно, какие поля используются
  
  
  // 3. Безопасный рефакторинг
  // При изменении типов TypeScript укажет все места,
  // которые требуют обновления.
    
  interface UserProfile {
    username: string;
    email: string;
    age: number;
  }
  
  function sendEmail(user: UserProfile): void {
    console.log(`Sending email to ${user.email}`);
  }
  
  // Если изменить структуру UserProfile,
  // TypeScript покажет все затронутые места
  
  
  //  4. Подсказки в IDE 
  //  Типизация улучшает автодополнение и навигацию по коду.
  
  const product = {
    id: 1,
    name: "Laptop",
    price: 999.99,
    inStock: true
  };
  
  // IDE подсказывает: id, name, price, inStock
  console.log(product.name);
  
  
  // Недостатки
 
  // 1. Требует привыкания
  // TypeScript требует понимания системы типов 
  // и дополнительных концепций.
   
  function logMessage(message: string | number): void {
    console.log(message);
  }
  
  // Например, union types (string | number) сначала непривычны. 
  
  // 2. Компиляция перед запуском
  // TypeScript код нельзя запустить напрямую.
  // Сначала нужно скомпилировать его в JavaScript.

  // Процесс: файл.ts -> компиляция (tsc) -> файл.js -> запуск
  
  
  // 3. Не все ошибки ловятся на этапе компиляции
  // TypeScript не может проверить данные,
  // полученные во время выполнения программы.
  // TypeScript проверяет типы.
  
  function parseJson(json: string) {
    return JSON.parse(json);
  }
  
  // Возможна runtime ошибка:
  // parseJson("invalid json");
  
  
  // 4. Избыточность для маленьких проектов
  // Для небольших скриптов строгая типизация
  // может быть неоправданной.
  
  function greet(name: string): string {
    return `Hello, ${name}!`;
  }
  
  // В JS было бы короче:
  // function greet(name) {
  //     return `Hello, ${name}!`;
  // }

  
  // Пример: обработка заказа
  
  // В JS структура объекта не очевидна
  //   function jsProcessOrder(order) {
  //     const total = order.price * order.quantity;
  //     return total;
  //   }
  
  // TypeScript — структура явно описана
  interface OrderItem {
    productId: number;
    price: number;
    quantity: number;
  }
  
  function tsProcessOrder(order: OrderItem): number {
    return order.price * order.quantity;
  }
  
  
  // Вывод
  
  // TypeScript делает код безопаснее и понятнее,
  // особенно в средних и крупных проектах.

  // Но требует дополнительных знаний и настройки,
  // поэтому не всегда оправдан для простых задач.
  
  // Выбор между TypeScript и JavaScript зависит от:
  // размера проекта;
  // требований к качеству и поддерживаемости кода.
