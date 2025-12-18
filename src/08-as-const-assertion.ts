// as const assertion
// `as const` используется для:
// запрета расширения (widening) типов
// фиксации литеральных типов
// создания readonly-структур


// Проблема: widening без as const

// Без `as const` TypeScript "расширяет" типы.

   const user = {
    role: "admin",
    active: true,
  };
  
  // Тип user:
  // {
  //   role: string;
  //   active: boolean;
  // }
  // role стал string, а не "admin"
  
  function checkRole(role: "admin" | "user") {
    console.log("Checked role:", role);
  }
  
  // Покажем проблему:
  console.log("User role type:", typeof user.role); // string (а не "admin")
  console.log("User role value:", user.role); // "admin"

  // Вот что не сработает:
  // checkRole(user.role); // Ошибка: string нельзя передать как "admin"|"user"
  // Потому что TS видит user.role как string, а не как "admin"

  
  // Решение: as const

  // `as const` фиксирует точные значения.

  const strictUser = {
    role: "admin",
    active: true,
  } as const;
  
  // Тип strictUser:
  // {
  //   readonly role: "admin";
  //   readonly active: true;
  // }
  
  // Теперь работает:
  checkRole(strictUser.role);  // strictUser.role имеет тип "admin"
  
  
  // as const с массивами

  const roles = ["admin", "user", "guest"] as const;
  
  // Тип:
  // readonly ["admin", "user", "guest"]
  
  type Role = typeof roles[number];
  
  const currentRole: Role = "admin";
  console.log("Current role:", currentRole);
  
  
  // as const для конфигураций

  const config = {
    env: "production",
    retries: 3,
  } as const;
  
  function startApp(env: "production" | "development") {
    console.log("Starting app in", env);
  }
  
  startApp(config.env);
  
  
// Вывод

// as const:
// Фиксирует точные значения (литеральные типы)
// Делает свойства readonly
// Предотвращает расширение типов

// Используется:
// В объектах конфигурации
// В аналогах enum (object + as const)
// При создании union-типов из массивов
// Когда нужны точные типы, а не общие
// Особенно полезно в сочетании с typeof
// для создания типов из констант.

export {};
