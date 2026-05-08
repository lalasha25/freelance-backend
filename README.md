Freelanz Backend API
Description

Freelanz Backend API merupakan sistem backend untuk platform freelance marketplace yang memungkinkan client mencari freelancer melalui portfolio video, mengirim request project, melakukan chat, dan mengelola progress project.

Backend ini dikembangkan menggunakan Node.js, Express.js, Prisma ORM, dan MySQL.

Fitur Utama 
Authentication :
1. Register user
2. Login user
3. JWT Authentication
4. Update user profile

Portfolio :
1. Create portfolio
2. Get all portfolios
3. Get portfolio detail
4. Update portfolio
5. Delete portfolio
6. Video portfolio
7. Category filter

Request Project :
1. Send project request
2. Get all requests
3. Get client requests
4. Get freelancer requests
5. Accept / reject request
6. Project status management

Chat:
1. Send message
2. Get chats by request/project

Tech Stack = Node.js, Express.js, Prisma ORM, MySQL, Swagger, JWT Authentication

Setup Environment Variables : 
pake .env
DATABASE_URL="mysql://root:@localhost:3306/freelanz_db"

JWT_SECRET="freelanzsecret"

PORT=5000

Migrasi Database: 
npx prisma migrate dev

menjalankan server = npm run dev 
http://localhost:5000

Dokumentasi API
Swagger Documentation: http://localhost:5000/api-docs

Endpoint API Utama
Auth
POST /api/auth/register
POST /api/auth/login
PUT /api/auth/profile

Portfolio
POST /api/portfolio
GET /api/portfolio
GET /api/portfolio/:id
PUT /api/portfolio/:id
DELETE /api/portfolio/:id

Request Project
POST /api/request
GET /api/request
GET /api/request/client
GET /api/request/freelancer
PUT /api/request/:id

Chat
POST /api/chat
GET /api/chat/:requestId

By elisha