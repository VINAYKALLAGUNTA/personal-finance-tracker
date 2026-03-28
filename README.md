# 🚀 Antigravity Finance Tracker

A premium, full-stack personal finance application built with the **MERN** stack (MongoDB, Express, React, Node.js). Track your income, manage expenses, set monthly budgets, and visualize your financial health with beautiful analytics.

![Premium UI](https://img.shields.io/badge/UI-Modern_Dark_Mode-blueviolet)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)

---

## ✨ Key Features

- **🔐 Secure Authentication**: Full user signup and login system using JWT (JSON Web Tokens) and bcrypt password hashing.
- **📑 Transaction Management**: Add, edit, and delete your income and expenses with ease.
- **📊 Interactive Analytics**: Professional charts (Bar & Pie) to visualize your spending patterns using Chart.js.
- **💰 Smart Budgeting**: Set a monthly spending limit and get real-time progress bars with overspent alerts.
- **🏷️ Custom Categories**: Manage your own unique categories for both income and expenses.
- **🔍 Advanced Filtering**: Search by keyword or filter transactions by type and date range.
- **🎨 Premium UI/UX**: Ultra-modern dark-mode interface with Framer Motion animations and toast notifications.

---

## 🛠️ Technology Stack

### **Frontend**
- **React (Vite)**: For a lightning-fast user interface.
- **Chart.js**: High-performance data visualization.
- **Framer Motion**: Smooth, professional animations.
- **Lucide React**: Beautiful icons.
- **Axios**: Clean API communication.
- **React Hot Toast**: Real-time notifications.

### **Backend**
- **Node.js & Express**: Scalable API architecture.
- **MongoDB & Mongoose**: Flexible NoSQL database.
- **JWT**: Secure token-based authentication.
- **Bcrypt.js**: Industry-standard password encryption.

---

## 🚀 Getting Started

### **1. Clone the repository**
```bash
git clone <your-repo-url>
cd personal-finance-tracker
```

### **2. Setup Backend**
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```
Start the server:
```bash
npm start
```

### **3. Setup Frontend**
```bash
cd ../frontend
npm install
```
Start the development server:
```bash
npm run dev
```

---

## 📸 Project Roadmap

- [x] **Phase 1-4**: Basic Auth & Transaction Management.
- [x] **Phase 5-6**: Search, Filters, and Custom Categories.
- [x] **Phase 7-8**: Charts, Analytics, and Budgeting.
- [x] **Phase 10**: UI/UX Polish & Modern Navigation.

---

## 📄 License
MIT License - feel free to use this project for your own learning or development!

---
*Created with ❤️ by Antigravity*
