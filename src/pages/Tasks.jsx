import { useMemo, useState } from "react";
import { Filter, Plus, Search } from "lucide-react";
import Modal from "../components/Modal.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";

function formatDetailDate(dateValue) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateValue));
}

function Tasks({
  tasks,
  storageError,
  addTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
  toggleTaskImportance,
}) {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalType, setModalType] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const visibleTasks = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return tasks
      .filter((task) => {
        const matchesSearch =
          task.title.toLowerCase().includes(normalizedSearch) ||
          task.description.toLowerCase().includes(normalizedSearch);

        const matchesFilter =
          statusFilter === "all" ||
          task.status === statusFilter ||
          (statusFilter === "important" && task.important);

        return matchesSearch && matchesFilter;
      })
      .sort((firstTask, secondTask) => {
        if (firstTask.important !== secondTask.important) {
          return firstTask.important ? -1 : 1;
        }

        return new Date(secondTask.createdAt) - new Date(firstTask.createdAt);
      });
  }, [searchText, statusFilter, tasks]);

  const pendingCount = tasks.filter((task) => task.status === "pending").length;
  const completedCount = tasks.filter((task) => task.status === "completed").length;
  const importantCount = tasks.filter((task) => task.important).length;

  function openModal(type, task = null) {
    setSelectedTask(task);
    setModalType(type);
  }

  function closeModal() {
    setSelectedTask(null);
    setModalType(null);
  }

  function findTask(taskId) {
    return tasks.find((task) => task.id === taskId);
  }

  function handleAddTask(taskData) {
    addTask(taskData);
    closeModal();
  }

  function handleUpdateTask(taskData) {
    if (!selectedTask) return;
    updateTask(selectedTask.id, taskData);
    closeModal();
  }

  function handleDeleteTask() {
    if (!selectedTask) return;
    deleteTask(selectedTask.id);
    closeModal();
  }

  return (
    <section className="page tasks-page">
      <div className="tasks-header">
        <div>
          <p className="eyebrow">Task Manager</p>
          <h1>Your tasks</h1>
          <p>Track pending, completed, and important work in one place.</p>
        </div>
        <button className="primary-button add-task-button" type="button" onClick={() => openModal("add")}>
          <Plus aria-hidden="true" />
          Add Task
        </button>
      </div>

      {storageError ? <p className="storage-warning">{storageError}</p> : null}

      <div className="task-stats" aria-label="Task summary">
        <div>
          <span>{tasks.length}</span>
          <p>Total</p>
        </div>
        <div>
          <span>{pendingCount}</span>
          <p>Pending</p>
        </div>
        <div>
          <span>{completedCount}</span>
          <p>Completed</p>
        </div>
        <div>
          <span>{importantCount}</span>
          <p>Important</p>
        </div>
      </div>

      <div className="task-toolbar">
        <label className="search-box">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search tasks"
          />
        </label>

        <label className="filter-box">
          <Filter aria-hidden="true" />
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">All tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="important">Important</option>
          </select>
        </label>
      </div>

      <TaskList
        tasks={visibleTasks}
        viewTask={(taskId) => openModal("view", findTask(taskId))}
        editTask={(taskId) => openModal("edit", findTask(taskId))}
        deleteTask={(taskId) => openModal("delete", findTask(taskId))}
        toggleStatus={toggleTaskStatus}
        toggleImportant={toggleTaskImportance}
      />

      <Modal isOpen={modalType === "add"} title="Add task" onClose={closeModal}>
        <TaskForm submitLabel="Create Task" onSubmit={handleAddTask} onCancel={closeModal} />
      </Modal>

      <Modal isOpen={modalType === "edit" && Boolean(selectedTask)} title="Edit task" onClose={closeModal}>
        <TaskForm
          initialTask={selectedTask}
          submitLabel="Save Changes"
          onSubmit={handleUpdateTask}
          onCancel={closeModal}
        />
      </Modal>

      <Modal isOpen={modalType === "view" && Boolean(selectedTask)} title="Task details" onClose={closeModal}>
        {selectedTask ? (
          <div className="task-details">
            <p className="task-status">{selectedTask.important ? "Important" : selectedTask.status}</p>
            <h3>{selectedTask.title}</h3>
            <p>{selectedTask.description}</p>
            <dl>
              <div>
                <dt>Status</dt>
                <dd>{selectedTask.status}</dd>
              </div>
              <div>
                <dt>Important</dt>
                <dd>{selectedTask.important ? "Yes" : "No"}</dd>
              </div>
              <div>
                <dt>Created</dt>
                <dd>{formatDetailDate(selectedTask.createdAt)}</dd>
              </div>
              <div>
                <dt>Updated</dt>
                <dd>{formatDetailDate(selectedTask.updatedAt)}</dd>
              </div>
            </dl>
          </div>
        ) : null}
      </Modal>

      <Modal isOpen={modalType === "delete" && Boolean(selectedTask)} title="Delete task" onClose={closeModal}>
        {selectedTask ? (
          <div className="confirm-delete">
            <p>
              Delete <strong>{selectedTask.title}</strong>? This removes it from local state and localStorage.
            </p>
            <div className="form-actions">
              <button className="secondary-button" type="button" onClick={closeModal}>
                Cancel
              </button>
              <button className="danger-button" type="button" onClick={handleDeleteTask}>
                Delete Task
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

export default Tasks;
