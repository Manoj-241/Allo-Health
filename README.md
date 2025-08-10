# 🏥 Front Desk System – Clinic Queue & Appointment Management

A simple **web-based application** to manage **patient queues** and **doctor appointments** at a clinic.  
Built with **NestJS + MySQL** on the backend and **Next.js + Tailwind CSS** on the frontend.

---

## 📌 Overview

The **Front Desk System** allows clinic staff to:
- Manage patient queues for walk-in patients.
- Book, reschedule, or cancel doctor appointments.
- View and update patient appointment statuses.
- Manage doctor profiles and availability.

---

## 🚀 Features

### **Authentication**
- Secure **JWT-based login** for front desk staff.
- Role-based access control.

### **Queue Management**
- Add walk-in patients with auto-generated queue numbers.
- Update status: `Waiting → With Doctor → Completed`.
- Optional urgent case priority.

### **Appointment Management**
- View available doctors & time slots.
- Book, reschedule, and cancel appointments.
- Track appointment statuses (Booked, Completed, Canceled).

### **Doctor Management**
- Add, edit, or delete doctor profiles.
- Search & filter by specialization, location, availability.


frontend/ # Next.js + Tailwind UI
├── pages/
├── components/
├── styles/
└── utils/

backend/ # NestJS + TypeORM
├── src/
├── auth/ # JWT authentication
├── doctors/ # Doctor management
├── patients/ # Patient records
├── queue/ # Queue management
├── appointments/ # Appointment management
└── ormconfig.js # DB config
- Add, edit, or delete doctor profiles.
- Search & filter by specialization, location, availability.
