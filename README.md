# 🏥 Hospital Management System

A comprehensive, full-stack Hospital Management System built with **Next.js** (React) for the frontend and **Express.js** for the backend. This system provides role-based portals for Admins, Doctors, Patients, Lab Technicians, Pharmacists, and Staff members.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![Express.js](https://img.shields.io/badge/Express.js-4-green?style=flat-square&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8-blue?style=flat-square&logo=mysql)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based secure authentication
- Role-based access control (RBAC)
- Protected routes for each user role
- Session management with localStorage

### 👨‍💼 Admin Portal
- Dashboard with system statistics and analytics
- User management (create, edit, delete users)
- Department management
- Operational reports and charts
- Billing administration

### 👨‍⚕️ Doctor Portal
- Personalized dashboard with appointment overview
- Patient management and history
- Prescription creation and management
- Availability schedule management
- Interactive calendar view

### 🧑‍🤝‍🧑 Patient Portal
- Health dashboard with appointment stats
- Book appointments with available doctors
- View and manage appointments
- Access prescriptions and lab reports
- View and pay invoices

### 🔬 Lab Technician Portal
- Manage test requests
- Upload and manage lab reports
- Patient records access
- Lab billing management

### 💊 Pharmacy Portal
- Medicine inventory management
- Dispense medications
- Low stock alerts
- Prescription fulfillment

### 💰 Billing Portal
- Create and manage invoices
- Process payments
- Payment history and reports

### 👩‍💻 Staff/Receptionist Portal
- Appointment scheduling and management
- Patient registration
- Billing access

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (React 18)
- **Styling:** Tailwind CSS 4 with custom theme
- **UI Components:** Radix UI primitives
- **Charts:** Recharts
- **Forms:** React Hook Form with Zod validation
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL with mysql2 driver
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles with theme
├── src/
│   ├── App.jsx             # Main React app with routing
│   ├── components/         # Reusable UI components
│   ├── context/            # React contexts (Auth)
│   ├── hooks/              # Custom hooks
│   ├── layouts/            # Page layouts per role
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin pages
│   │   ├── doctor/         # Doctor pages
│   │   ├── patient/        # Patient pages
│   │   ├── lab/            # Lab technician pages
│   │   ├── pharmacy/       # Pharmacy pages
│   │   ├── billing/        # Billing pages
│   │   └── staff/          # Staff pages
│   └── services/           # API service layer
├── backend/
│   ├── server.js           # Express server entry
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   └── routes/             # API routes
└── components/ui/          # Shadcn UI components
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- MySQL 8.0+
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/talharusman/Hospital_Managment_System.git
   cd Hospital_Managment_System
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=hospital_db
   DB_PORT=3306
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=7d
   PORT=5000
   ```

5. **Set up the database**
   - Create a MySQL database named `hospital_db`
   - Run the database migrations/scripts (if available)

6. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   Backend runs on `http://localhost:5000`

7. **Start the frontend development server**

   If the backend is not running at `http://localhost:5000`, create a `.env.local` file in the repository root and set its API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

## 🔑 Demo Credentials

Use these credentials to test different user roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | password123 |
| Doctor | dr.cardiology@hospital.com | password123 |
| Patient | jane.doe@hospital.com | password123 |
| Lab Technician | labtech@hospital.com | password123 |
| Pharmacist | pharma@hospital.com | password123 |
| Staff | staff@hospital.com | password123 |

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Patient registration

### Admin
- `GET /api/admin/users` - List all users
- `POST /api/admin/users` - Create user
- `GET /api/admin/departments` - List departments
- `GET /api/admin/statistics` - System statistics

### Doctor
- `GET /api/doctor/dashboard` - Doctor dashboard
- `GET /api/doctor/appointments` - Doctor's appointments
- `GET /api/doctor/patients` - Doctor's patients
- `POST /api/doctor/prescriptions` - Create prescription

### Patient
- `GET /api/patient/dashboard` - Patient dashboard
- `POST /api/patient/appointments` - Book appointment
- `GET /api/patient/prescriptions` - View prescriptions
- `GET /api/patient/lab-reports` - View lab reports

### Lab
- `GET /api/lab/tests` - List test requests
- `POST /api/lab/tests/:id/report` - Upload report

### Pharmacy
- `GET /api/pharmacy` - List medicines
- `POST /api/pharmacy/dispense` - Dispense medicine

### Billing
- `GET /api/billing/invoices` - List invoices
- `POST /api/billing/invoices` - Create invoice
- `POST /api/billing/payments` - Process payment

## 🎨 Theming

The application supports both light and dark modes with a carefully crafted color palette. Theme colors are defined using CSS custom properties in `app/globals.css`.

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ for healthcare management**
