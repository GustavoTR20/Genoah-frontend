# GENOAH Frontend

---

## Description

GENOAH Frontend is a modern subscription management web application developed using React and Vite.

The application allows users to manage digital subscriptions, organize services, monitor monthly and annual expenses, filter subscriptions by status and perform complete CRUD operations through a responsive and modern interface.

Users can create individual accounts, manage their own subscriptions and track future expenses through an interactive dashboard.

---

## Features

- User registration and login
- JWT authentication and session expiration handling
- Individual subscription management
- Create new subscriptions
- Edit existing subscriptions
- Delete subscriptions with confirmation
- Filter subscriptions by status
- Search subscriptions dynamically
- Monthly and yearly billing cycles
- Custom subscription duration
- Upcoming payment dates
- Real-time monthly, annual and planned cost calculation
- Interactive spending forecast for the next 6 or 12 months
- Responsive desktop and mobile interface
- Component-based React architecture
- Modern UI inspired by SaaS dashboards

---

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- CSS3
- Axios
- React Hooks
- Recharts
- Component-Based Architecture

### Backend
- Node.js
- Express.js
- Prisma ORM
- MongoDB Atlas
- REST API
- JWT
- Bcrypt
- CORS

### Tools & Version Control
- Git
- GitHub
- VS Code
- Render

---

## Project Development

This project was developed based on a previous CRUD application originally created by me as part of my full stack development learning process.

The application was redesigned and expanded into a modern subscription management dashboard with a cleaner UI, reusable React components and improved frontend organization.

The frontend was built using React and Vite, focusing on responsive dashboard design, state management and component-based architecture.

The project is connected to a separate backend application developed with Node.js, Express and Prisma ORM, using MongoDB Atlas as the database service.

The backend is responsible for handling user authentication, CRUD operations, API requests, subscription management and database communication through REST endpoints.

During development, the project structure was refactored multiple times to improve maintainability and code organization by separating reusable UI sections into independent React components.

---

## Project Structure

```bash
react-project/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── trash.png
│   │
│   ├── components/
│   │   ├── footer.jsx
│   │   ├── sidebar.jsx
│   │   ├── spendingChart.jsx
│   │   ├── subscriptionForm.jsx
│   │   ├── subscriptionTable.jsx
│   │   ├── topbar.jsx
│   │   └── upcomingPayments.jsx
│   │
│   ├── pages/
│   │   ├── dashboard/
│   │   │   ├── index.jsx
│   │   │   └── style.css
│   │   ├── home/
│   │   │   ├── index.jsx
│   │   │   └── style.css
│   │   ├── login/
│   │   │   └── index.jsx
│   │   ├── register/
│   │   │   └── index.jsx
│   │   └── auth.css
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │   ├── subscriptionCosts.js
│   │   ├── subscriptionDates.js
│   │   └── subscriptionForecast.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## GitHub Repository Frontend

https://github.com/GustavoTR20/Genoah-frontend

---

## GitHub Repository Backend

https://github.com/GustavoTR20/Genoah-backend

---

## Live Website

The project is deployed on Render and can be accessed at:

https://genoah-frontend.onrender.com/

The application is intended for portfolio demonstration purposes.
Please use fictional data only.

The first request may take longer due to Render's free hosting plan.

---

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/GustavoTR20/Genoah-frontend.git
```

2. Navigate to the project folder:

```bash
cd Genoah-frontend/react-project
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the project folder:

```env
VITE_API_URL=http://localhost:3000
```

5. Make sure the backend server is running.

6. Start the development server:

```bash
npm run dev
```

7. Open in browser:

```txt
http://localhost:5173
```