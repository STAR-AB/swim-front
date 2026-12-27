import { exercises } from "../data";
import { Link } from "react-router";
import "./Exercises.css";
export default function Exercises() {
  return (
    <div className="exercise">
      <h1>Exercises</h1>
      {exercises.map((exercise) => (
        <div key={exercise.id} className="card">
          <h2>{exercise.title}</h2>
          <p>{exercise.position}</p>
          <p>
            <strong>Level:</strong> {exercise.level}
          </p>
          <Link to={`/exercises/${exercise.id}`} className="button">
            View Exercise
          </Link>
        </div>
      ))}
    </div>
  );
}
