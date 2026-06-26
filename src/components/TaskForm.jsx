import { useEffect, useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  status: "pending",
  important: false,
};

function TaskForm({ initialTask = null, submitLabel = "Save Task", onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialTask?.title || emptyTask.title);
  const [description, setDescription] = useState(initialTask?.description || emptyTask.description);
  const [status, setStatus] = useState(initialTask?.status || emptyTask.status);
  const [important, setImportant] = useState(initialTask?.important || emptyTask.important);
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(initialTask?.title || emptyTask.title);
    setDescription(initialTask?.description || emptyTask.description);
    setStatus(initialTask?.status || emptyTask.status);
    setImportant(initialTask?.important || emptyTask.important);
    setError("");
  }, [initialTask]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Please enter both a task title and description.");
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      status,
      important,
    });

    if (!initialTask) {
      setTitle(emptyTask.title);
      setDescription(emptyTask.description);
      setStatus(emptyTask.status);
      setImportant(emptyTask.important);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {error ? <p className="form-error">{error}</p> : null}

      <label>
        Task title
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Write a clear task title"
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Add the important details"
          rows="5"
        />
      </label>

      <div className="form-row">
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={important}
            onChange={(event) => setImportant(event.target.checked)}
          />
          Important
        </label>
      </div>

      <div className="form-actions">
        <button className="secondary-button" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="primary-button" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
