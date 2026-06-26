import TaskCard from "./TaskCard.jsx";

function TaskList({
  tasks,
  viewTask,
  editTask,
  deleteTask,
  toggleStatus,
  toggleImportant,
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks found</h3>
        <p>Add a task or adjust your search and filter options.</p>
      </div>
    );
  }

  return (
    <section className="task-grid" aria-label="Task list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          description={task.description}
          status={task.status}
          important={task.important}
          createdAt={task.createdAt}
          viewTask={viewTask}
          editTask={editTask}
          deleteTask={deleteTask}
          toggleStatus={toggleStatus}
          toggleImportant={toggleImportant}
        />
      ))}
    </section>
  );
}

export default TaskList;
