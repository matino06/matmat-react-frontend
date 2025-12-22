# MatMat – React Frontend (Legacy)

This repository contains an **earlier React-based frontend implementation** of **MatMat**, an interactive learning platform designed to help Croatian high school students prepare for the **State Matura Mathematics Exam**.

This version predates the current SvelteKit frontend and was primarily used to validate core ideas, backend integration, and learning workflows.

---

## 📌 Project Context

MatMat is built around the idea of _learning with understanding_, not memorization.  
This React frontend focuses on:

- Solving math tasks with detailed explanations
- Tracking user progress through chapter unlocking
- Providing an internal interface for **task creation and management**

The backend used by this frontend is **the same backend** used by the current production version.

---

## 🚀 Key Features

### ✏️ Math Tasks with Step-by-Step Explanations

- Display of math problems fetched from the backend
- Detailed step-by-step solutions explaining reasoning
- Optional images attached to tasks and solution steps

![Task](public/Task.png)

---

### 📊 Progress Tracking

- Dedicated progress page
- Displays which lessons / chapters are:
  - ✅ Unlocked
  - 🔒 Locked
- Unlocking logic is fully handled by the backend

> Unlike the newer frontend, this version does **not** display a percentage-based progress indicator.

![Progress](public/progress.png)

---

### 🧩 Task Creation Interface (Admin / Internal Tool)

This frontend includes a **task creation page**, used to populate the platform with content:

- Input task question
- Define the correct answer
- Add step-by-step solution explanations
- Attach images when needed
- Submit task data via a POST request to the backend

The backend then stores and processes the task for future student use.

![Creation](public/task_creation_page.png)

---

### 🔗 Backend Integration

- Communicates with the MatMat backend via REST API
- Uses the same data models and endpoints as the current frontend
- Backend handles:
  - Spaced repetition logic
  - Progress calculation
  - Task scheduling and persistence

---

## 🛠️ Tech Stack

- **Framework:** React
- **Language:** JavaScript
- **State Management:** React Hooks
- **API Communication:** REST
- **Authentication:** Firebase (via backend)
- **Backend:** Spring Boot (shared with current frontend)

---

## 🧪 Project Status

This frontend is **no longer actively developed** and has been superseded by the SvelteKit-based frontend.

It remains valuable as:

- A proof-of-concept
- An internal content creation tool
- A demonstration of early architectural decisions
- Part of the overall evolution of the MatMat platform

---

## 🔗 Related Repositories

- **Current Frontend (SvelteKit):** https://github.com/matino06/matmat-frontend
- **Backend:** https://github.com/matino06/matmat-backend
- **Live Website:** https://matmat.online

---

## 🧠 Notes

This repository represents an important step in the development of MatMat and demonstrates the iterative improvement of both frontend architecture and user experience over time.
