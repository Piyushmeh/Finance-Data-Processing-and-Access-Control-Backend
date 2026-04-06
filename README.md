Finance Dashboard Backend

🔹 Overview :-

  Backend system for managing financial records
  Includes role-based access control
  Built to simulate a simple finance dashboard

🔹 What I Implemented :-

  User authentication using JWT
  Role-based access (Viewer, Analyst, Admin)
  Financial records (income & expense)
  Dashboard APIs for summary and category-wise data

🔹 Tech Stack :-

  Node.js
  Express.js
  MongoDB (Mongoose)
  JWT (Authentication)
  Zod (Validation)

🔹 API Endpoints :-

Auth

POST /api/auth/register → Register user
POST /api/auth/login → Login user

Records

GET /api/records?page=1&limit=10 → Fetch records
POST /api/records → Create record (Admin only)

Dashboard

GET /api/dashboard/summary → Income, expense, balance
GET /api/dashboard/categories → Category-wise expenses


🔹 Roles & Access
Viewer :- Can only access dashboard APIs
Analyst :-
Can view records
Can access dashboard
Admin :-
Full access
Can create records

🔹 How I Structured the Project :-

Controllers → handle request/response
Services → contain business logic
Middleware → authentication & role checks
Models → database schemas


🔹 How to Run
npm install
npm run dev

Create .env file:

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret


🔹 Testing
Use Postman or Thunder Client
Steps:
Register user
Login → get token
Add token in Authorization header
Test records & dashboard APIs