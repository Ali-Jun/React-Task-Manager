import { Code2, GitBranch, Route, Workflow } from "lucide-react";

const concepts = [
  {
    icon: Code2,
    title: "Components and Props",
    text: "Navbar, TaskList, TaskCard, TaskForm, and Modal keep the interface organized. Task data and handlers move from parent to child through props.",
  },
  {
    icon: Workflow,
    title: "Hooks and State",
    text: "useState manages tasks, inputs, search, filters, and modals. useEffect loads and saves tasks with localStorage.",
  },
  {
    icon: Route,
    title: "Routing",
    text: "React Router provides Home, Tasks, and About pages without reloading the browser.",
  },
  {
    icon: GitBranch,
    title: "Reconciliation",
    text: "The task list renders with .map() and stable task IDs, so React can update only the items that changed.",
  },
];

function About() {
  return (
    <section className="page">
      <div className="page-heading">
        <p className="eyebrow">About App</p>
        <h1>What this project practices</h1>
        <p>
          This app is intentionally small, but it touches the React concepts needed for many larger
          frontend projects.
        </p>
      </div>

      <div className="concept-grid">
        {concepts.map(({ icon: Icon, title, text }) => (
          <article className="concept-item" key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default About;
