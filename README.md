

## Description
# 🚀 NestJS Learning Journey

## 🧠 Overview
This project documents my hands-on learning and practical exploration of **NestJS**, a progressive Node.js framework for building efficient, scalable, and maintainable server-side applications.

I practiced creating a fully functional backend using **NestJS** integrated with **PostgreSQL**, implementing RESTful APIs, validation, authentication, and modular architecture.

---

## 📂 Project Folder Structure


## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

---

## ✅ What I’ve Learned So Far

### 1️⃣ NestJS Core Concepts  
- Modules, Controllers, and Services  
- Dependency Injection  
- Decorators and Lifecycle Hooks  
- Exception Filters, Pipes, and Interceptors  
- Environment configuration using `.env`  

### 2️⃣ API Development  
- Created endpoints for **User CRUD operations** (Create, Read, Update, Delete)  
- Implemented DTOs for **input validation** using `class-validator`  
- Used placeholders and parameter decorators for cleaner routes  

### 3️⃣ Database Integration (PostgreSQL + TypeORM)  
- Configured database connection and entities  
- Performed CRUD operations using TypeORM  
- Implemented relationships and query optimizations  
- Used migrations and connection pooling  

### 4️⃣ Authentication & Security  
- Implemented **JWT Authentication** (Login, Register, Protect Routes)  
- Used **Guards** and **Decorators** for route protection  
- Secured API endpoints with token-based access  

### 5️⃣ Performance Optimization  
- Added middleware for logging and request handling  
- Setup global validation and error handling  
- Structured the project using modular, scalable architecture  

### 6️⃣ AWS Learning (In Progress)  
- Started exploring **AWS infrastructure & deployment**  
- Learning about services like **EC2, S3, RDS, and Elastic Beanstalk**  
- Goal: Deploy the NestJS app to AWS for real-world experience  

---

## 🧭 Next Steps
- Deepen AWS understanding and deployment practice  
- Add caching (Redis), rate limiting, and advanced optimizations  
- Integrate testing using Jest  
- Explore GraphQL and WebSockets in NestJS  

---

## 🛠️ Tech Stack
- **Backend Framework:** NestJS  
- **Language:** TypeScript  
- **Database:** PostgreSQL (TypeORM)  
- **Authentication:** JWT  
- **Environment:** Node.js  
- **Hosting (Learning):** AWS  

---

## 📌 Folder Path
## 📂 Folder Structure

```bash
D:/Programming/NestJS_Learning_Project/
│
├── src/
│   ├── main.ts                # Entry point of the application
│   ├── app.module.ts          # Root module
│   │
│   ├── users/                 # User Module
│   │   ├── users.controller.ts   # Handles API routes for users
│   │   ├── users.service.ts      # Business logic for user operations
│   │   ├── users.module.ts       # Module configuration
│   │   ├── dto/                  # Data Transfer Objects (Validation)
│   │   └── entities/             # Database entities (TypeORM)
│   
│                    
│                  
│   
│   
│
├── .env                      # Environment variables
├── .gitignore                # Git ignored files
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project documentation



Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
