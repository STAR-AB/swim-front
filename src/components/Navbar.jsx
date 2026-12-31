import { Link } from "react-router";
export default function Navbar() {
  // Link changes the page without reloading the site
  return (
    <nav className="navbar">
      <h1>Swim</h1>
      <ul>
        <Link to="/">Home</Link>
        <Link to="/exercises">Exercises</Link>
      </ul>
    </nav>
  );
}
