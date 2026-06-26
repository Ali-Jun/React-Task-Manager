import {
  CheckCircle2,
  Eye,
  Pencil,
  RotateCcw,
  Star,
  StarOff,
  Trash2,
} from "lucide-react";

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateValue));
}

function TaskCard({
  id,
  title,
  description,
  status,
  important,
  createdAt,
  viewTask,
  editTask,
  deleteTask,
  toggleStatus,
  toggleImportant,
}) {
  const isCompleted = status === "completed";
  const cardClassName = [
    "task-card",
    isCompleted ? "task-card-completed" : "task-card-pending",
    important ? "task-card-important" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClassName}>
      <div className="task-card-header">
        <div>
          <p className="task-status">{important ? "Important" : status}</p>
          <h3>{title}</h3>
        </div>
        <button
          className={`icon-button ${important ? "active-important" : ""}`}
          type="button"
          onClick={() => toggleImportant(id)}
          aria-label={important ? `Remove ${title} from important tasks` : `Mark ${title} as important`}
          title={important ? "Remove important" : "Mark important"}
        >
          {important ? <StarOff aria-hidden="true" /> : <Star aria-hidden="true" />}
        </button>
      </div>

      <p className="task-description">{description}</p>

      <div className="task-meta">
        <span className={`status-pill status-${status}`}>{status}</span>
        <span>Created {formatDate(createdAt)}</span>
      </div>

      <div className="task-actions">
        <button
          className="icon-button"
          type="button"
          onClick={() => viewTask(id)}
          aria-label={`View details for ${title}`}
          title="View details"
        >
          <Eye aria-hidden="true" />
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={() => editTask(id)}
          aria-label={`Edit ${title}`}
          title="Edit task"
        >
          <Pencil aria-hidden="true" />
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={() => toggleStatus(id)}
          aria-label={isCompleted ? `Mark ${title} incomplete` : `Mark ${title} complete`}
          title={isCompleted ? "Mark incomplete" : "Mark complete"}
        >
          {isCompleted ? <RotateCcw aria-hidden="true" /> : <CheckCircle2 aria-hidden="true" />}
        </button>
        <button
          className="icon-button danger"
          type="button"
          onClick={() => deleteTask(id)}
          aria-label={`Delete ${title}`}
          title="Delete task"
        >
          <Trash2 aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
