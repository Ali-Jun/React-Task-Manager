import { NavLink } from "react-router-dom";
import { CheckSquare } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="Task Manager home">
        <CheckSquare aria-hidden="true" />
        <span>Task Manager</span>
      </NavLink>

      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
