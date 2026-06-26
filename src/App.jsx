import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Tasks from "./pages/Tasks.jsx";

const STORAGE_KEY = "react-task-manager-tasks";

const starterTasks = [
  {
    id: "starter-1",
    title: "Plan the React project",
    description: "Break the task manager into pages, reusable components, and shared state.",
    status: "completed",
    important: false,
    createdAt: "2026-06-26T09:00:00.000Z",
    updatedAt: "2026-06-26T09:30:00.000Z",
  },
  {
    id: "starter-2",
    title: "Practice props",
    description: "Pass title, description, status, and task actions down to TaskCard.",
    status: "pending",
    important: true,
    createdAt: "2026-06-26T10:00:00.000Z",
    updatedAt: "2026-06-26T10:00:00.000Z",
  },
];

function createTaskId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [hasLoadedTasks, setHasLoadedTasks] = useState(false);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        setTasks(starterTasks);
      }
    } catch {
      setTasks(starterTasks);
      setStorageError("Saved tasks could not be loaded, so starter tasks are shown.");
    } finally {
      setHasLoadedTasks(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedTasks) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      setStorageError("");
    } catch {
      setStorageError("Tasks are updated on screen, but could not be saved to localStorage.");
    }
  }, [hasLoadedTasks, tasks]);

  function addTask(taskData) {
    const now = new Date().toISOString();
    const newTask = {
      id: createTaskId(),
      title: taskData.title,
      description: taskData.description,
      status: taskData.status,
      important: taskData.important,
      createdAt: now,
      updatedAt: now,
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  }

  function updateTask(taskId, taskData) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: taskData.title,
              description: taskData.description,
              status: taskData.status,
              important: taskData.important,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }

  function toggleTaskStatus(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  }

  function toggleTaskImportance(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              important: !task.important,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  }

  return (
    <>
      <Navbar />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/tasks"
            element={
              <Tasks
                tasks={tasks}
                storageError={storageError}
                addTask={addTask}
                updateTask={updateTask}
                deleteTask={deleteTask}
                toggleTaskStatus={toggleTaskStatus}
                toggleTaskImportance={toggleTaskImportance}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
