TASKFLOW – MERN TASK MANAGEMENT APPLICATION

--------------------------------------------------

OVERVIEW:

TaskFlow is a full-stack task management web application built using the MERN stack.
It enables teams and individuals to create projects, assign tasks, and track progress
with role-based access control.

The application demonstrates practical implementation of authentication, REST APIs,
and scalable backend architecture.

--------------------------------------------------

KEY FEATURES:

• User Authentication (Signup/Login using JWT)
• Role-Based Access Control (Admin / Member)
• Project and Task Management
• Task Assignment and Status Tracking
• Dashboard for monitoring tasks and progress
• Secure backend with protected routes
• Fully deployed backend on Render( Because project live link not working in browser after successfully deployed on railway)
(https://taskflow-production-bac3.up.railway.app) - Not working


--------------------------------------------------

TECH STACK:

Frontend:
- React (Vite)
- Tailwind (UI styling)

Backend:
- Node.js
- Express.js

Database:
- MongoDB Atlas

Authentication:
- JSON Web Tokens (JWT)

Deployment:
- Render

--------------------------------------------------

SYSTEM DESIGN HIGHLIGHTS:

• RESTful API architecture
• Modular backend structure (routes, controllers, models)
• Middleware-based authentication and authorization
• Scalable folder organization for real-world projects
• Clean separation of frontend and backend

--------------------------------------------------

PROJECT STRUCTURE:

taskflow/
│
├── client/        → React frontend
├── server/        → Node + Express backend
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── config/
│
└── README.txt

--------------------------------------------------

LOCAL SETUP INSTRUCTIONS:

1. Clone the repository:
   git clone https://github.com/Adityayadav052004/taskflow.git

2. Backend setup:
   cd server
   npm install
   npm run dev

3. Frontend setup:
   cd client
   npm install
   npm run dev


LIVE DEPLOYMENT:

Live URL:
https://taskflow-huao.onrender.com 
(Link is working in browser)

--------------------------------------------------

DEMO VIDEO:

(Add your 2–5 minute demo video link here)

--------------------------------------------------

FUTURE IMPROVEMENTS:

• Add drag-and-drop task management
• Email notifications for task updates
• Real-time updates using WebSockets
• Improved UI/UX with modern design system

--------------------------------------------------

AUTHOR:

Aditya Kumar Yadav
Email: adityakumar052004@gmail.com

--------------------------------------------------

NOTES:

This project was developed as part of a technical assignment.
It focuses on backend design, authentication, and real-world application structure.

--------------------------------------------------
