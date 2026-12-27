import { Link } from "react-router";
export default function Navbar() {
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