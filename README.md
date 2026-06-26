# React Task Manager App

A beginner-friendly task manager built with Vite, React, and React Router. It demonstrates components, props, hooks, routing, modals, reconciliation with unique keys, local state management, and browser `localStorage`.

## Features

- Add, edit, delete, complete, reopen, and mark tasks as important.
- Search tasks by title or description.
- Filter tasks by all, pending, completed, or important status.
- View task details in a modal.
- Confirm deletion in a modal.
- Save tasks to `localStorage` so they remain after refresh.
- Responsive CSS layout with distinct styles for pending, completed, and important tasks.

## Project Structure

```bash
src/
├── components/
│   ├── Navbar.jsx
│   ├── TaskCard.jsx
│   ├── TaskList.jsx
│   ├── TaskForm.jsx
│   └── Modal.jsx
├── pages/
│   ├── Home.jsx
│   ├── Tasks.jsx
│   └── About.jsx
├── App.jsx
├── main.jsx
└── App.css
```

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Component Guide

- `Navbar`: Shows navigation links for Home, Tasks, and About.
- `TaskCard`: Receives task data and action handlers through props, then renders one task.
- `TaskList`: Uses `.map()` to render `TaskCard` components with `key={task.id}`.
- `TaskForm`: Manages form input state for adding and editing tasks.
- `Modal`: Reusable popup wrapper for forms, details, and delete confirmation.
- `Home`: Introduces the app and links to the task manager.
- `Tasks`: Main task manager page for search, filter, add, edit, delete, and modal state.
- `About`: Explains the React concepts practiced in the project.
