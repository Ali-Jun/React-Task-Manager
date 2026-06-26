import { ArrowRight, ListTodo, Search, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page home-page">
      <div className="home-copy">
        <p className="eyebrow">Vite + React practice project</p>
        <h1>Manage tasks while learning the core React patterns.</h1>
        <p>
          Create tasks, edit them, mark them complete, flag important work, and keep everything saved
          in the browser after refresh.
        </p>
        <Link className="primary-link" to="/tasks">
          Open Task Manager
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      <div className="feature-strip" aria-label="App highlights">
        <div>
          <ListTodo aria-hidden="true" />
          <span>Reusable components</span>
        </div>
        <div>
          <Search aria-hidden="true" />
          <span>Search and filter</span>
        </div>
        <div>
          <ShieldCheck aria-hidden="true" />
          <span>localStorage persistence</span>
        </div>
      </div>
    </section>
  );
}

export default Home;
