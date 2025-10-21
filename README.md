🚀 Template Engines Demo Project (Express, Node.js, MongoDB, React-ready API)

Цей проєкт демонструє повний CRUD-бекенд на Node.js/Express з MongoDB через Mongoose, підготовлений для інтеграції з React.
Реалізована автентифікація користувачів, CRUD для користувачів та статей, а також розширене API для тестових даних.

🛠️ Технологічний стек

Сервер: Node.js, Express

База даних: MongoDB Atlas (через Mongoose)

Автентифікація: JWT + bcryptjs

Frontend-ready: React або будь-який SPA клієнт

✨ Основний функціонал
1. Аутентифікація користувачів

Реєстрація та вхід: POST /api/auth/register, POST /api/auth/login

JWT-токен: Використовується для захисту маршрутов API (Authorization: Bearer <token>)

Захищені маршрути: middleware isAuthenticated

Видалення користувача: DELETE /api/users/:id

2. Керування користувачами (Users CRUD)
Метод	Маршрут	Опис
GET	/api/users	Отримати всіх користувачів (без паролів)
GET	/api/users/:id	Отримати одного користувача
PUT	/api/users/:id	Оновити користувача (захищено)
DELETE	/api/users/:id	Видалити користувача (захищено)
3. Керування статтями (Articles CRUD)
Метод	Маршрут	Опис
GET	/api/articles	Отримати всі статті
GET	/api/articles/:id	Отримати одну статтю
POST	/api/articles	Створити статтю (захищено)
PUT	/api/articles/:id	Оновити статтю (захищено, лише автор)
DELETE	/api/articles/:id	Видалити статтю (захищено, лише автор)
4. Розширене CRUD API для TestItem (/api/db-ops)
Метод	Маршрут	Опис
POST	/api/db-ops/insert-one	Додати один документ
POST	/api/db-ops/insert-many	Додати масив документів
PUT	/api/db-ops/update-one/:id	Часткове оновлення документа
PUT	/api/db-ops/update-many	Масове оновлення по фільтру
PUT	/api/db-ops/replace-one/:id	Повна заміна документа
DELETE	/api/db-ops/delete-one/:id	Видалити один документ за ID
DELETE	/api/db-ops/delete-many	Видалити декілька документів за фільтром
GET	/api/db-ops/find-with-projection	Отримати документи з проекцією
🔑 Аутентифікація для React

Після логіну повертається JWT-токен:

POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}


Використання токена у запитах:

GET /api/users
Authorization: Bearer <TOKEN>

⚙️ Встановлення та запуск
📋 Передумови

Node.js v18+

MongoDB Atlas або локальний MongoDB

1. Встановлення залежностей
npm install

2. Створіть .env файл
PORT=3001
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=some_strong_secret
CORS_ORIGIN=http://localhost:3000

3. Запуск сервера
node server.js
# або для авто-перезапуску при зміні коду
npx nodemon server.js


Сервер доступний за http://localhost:3001

4. Тестування API

Використовуйте Postman, Thunder Client або React frontend.

Всі захищені маршрути вимагають JWT токен у заголовку Authorization.

📦 Структура проекту (скорочено)
/server
 ├─ models/
 │   ├─ User.js
 │   └─ Article.js
 ├─ controllers/
 │   ├─ userController.js
 │   └─ articleController.js
 ├─ routes/
 │   ├─ userRoutes.js
 │   └─ articleRoutes.js
 ├─ middleware/
 │   └─ auth.js
 ├─ config/
 │   └─ db.js
 └─ server.js

🧠 Автор

Yurii Zvirianskyj
Full Stack JS Developer
📦 GitHub: yurii0210