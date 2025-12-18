// utility types

// Utility Types - это встроенные generic-типы,
// которые помогают преобразовывать существующие типы
// без дублирования кода.


// Базовый тип для примеров
  interface User {
    id: number;
    name: string;
    email: string;
    isAdmin: boolean;
  }
  
// Partial<T> - делает все свойства типа необязательными

// Часто используется для обновлений или форм,
// где нужно отправить только изменённые поля.
  
  type PartialUser = Partial<User>;
  
  function updateUser(id: number, data: PartialUser): void {
    console.log(`Updating user ${id}`, data);
  }
  
  updateUser(1, { name: "Alice" });      // Можно отправить только имя
  updateUser(2, { email: "test@example.com" }); // Или только email
  // updateUser(3, {});                  // Или вообще ничего
  
  
  // Required<T> - делает все свойства обязательными

  // Полезно, когда тип содержит optional-поля,
  // но в определённом месте они обязательны.
  
  interface DraftPost {
    title?: string; // Необязательное
    content?: string; // Необязательное
  }
  
  type PublishedPost = Required<DraftPost>;
  
  const post: PublishedPost = {
    title: "Hello", // Обязательное
    content: "Post content" // Обязательное
  };
  
  
  // Readonly<T> - запрещает изменение свойств объекта

  // Используется для защиты данных от случайных изменений.
  
  type ReadonlyUser = Readonly<User>;
  
  const readonlyUser: ReadonlyUser = {
    id: 1,
    name: "Bob",
    email: "bob@example.com",
    isAdmin: false
  };
  
  // Ошибка компиляции:
  // readonlyUser.name = "New Name";
  
  
  // Pick<T, K> — выбирает только нужные свойства

  // Часто используется для DTO или публичных API,
  // когда нужно вернуть не все поля объекта.

  
  type UserPreview = Pick<User, "id" | "name">;
  
  const userPreview: UserPreview = {
    id: 1,
    name: "Alice"
  };
  
  
  // Omit<T, K> - исключает указанные свойства

  // Удобно, когда нужно убрать чувствительные данные
  // или не нужные для конкретной задачи поля.
  
  type UserWithoutEmail = Omit<User, "email">;
  
  const safeUser: UserWithoutEmail = {
    id: 1,
    name: "Alice",
    isAdmin: false
    // email убран
  };
  
  
  // Record<K, T> — создаёт объект с заданными ключами и значениями

  // Часто используется для словарей, конфигураций, маппинга значений.
  
  type UserRoles = "admin" | "user" | "guest";
  
  const rolePermissions: Record<UserRoles, string[]> = {
    admin: ["read", "write", "delete"],
    user: ["read"],
    guest: []
  };
  
  
  // Комбинация utility types

  // Utility types можно комбинировать для сложных преобразований.
  
  type ReadonlyUserPreview = Readonly<Pick<User, "id" | "name">>;
  
  const preview: ReadonlyUserPreview = {
    id: 1,
    name: "Readonly User"
  };
  
  // preview.name = "New"; // Ошибка компиляции
  

  // Демонстрация работы
  console.log("Published post:", post);
  console.log("Readonly user:", readonlyUser);
  console.log("User preview:", userPreview);
  console.log("Safe user:", safeUser);
  console.log("Role permissions:", rolePermissions);
  console.log("Readonly preview:", preview);
  
  
// Вывод

// Utility Types помогают:
// Не дублировать код типов
// Делать типы более гибкими
// Улучшать читаемость кода

// Partial - для обновлений и форм
// Required - когда все поля обязательны
// Readonly - для защиты от изменений
// Pick - для выбора нужных полей
// Omit - для исключения ненужных полей
// Record - для словарей и конфигураций

export {};
