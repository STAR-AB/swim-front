import { exercises } from "../data";
import { Link } from "react-router";
import "./Exercises.css";
export default function Exercises({ progress }) {
  // Return the status of one exercise: "done", "pending" or "locked"
  const getStatus = (exerciseId) => {
    const row = progress.find((item) => item.exercise_id === exerciseId);
    // No row in progress means the exercise is locked
    if (!row) {
      return "locked";
    }
    return row.status;
  };
  // Numbers for the progress bar
  const doneCount = progress.filter((item) => item.status === "done").length;
  const total = exercises.length;
  const percent = (doneCount / total) * 100;
  return (
    <div className="exercise">
      <h1>Exercises</h1>
      <p>
        {doneCount} of {total} served
      </p>
      {/* The outer div is the empty bar, the inner div is the blue part */}
      <div className="bar">
        <div className="bar-fill" style={{ width: `${percent}%` }}></div>
      </div>
      {/* One card per exercise */}
      {exercises.map((exercise) => (
        <div key={exercise.id} className="card">
          <h2>{exercise.title}</h2>
          <p>{exercise.position}</p>
          <p>
            <strong>Level:</strong> {exercise.level}
          </p>
          <span className={`badge ${getStatus(exercise.id)}`}>
            {getStatus(exercise.id)}
          </span>
          {/* Locked: a disabled button. Otherwise: a link to the exercise */}
          {getStatus(exercise.id) == "locked" ? (
            <button className="button-locked" disabled>
              Locked
            </button>
          ) : (
            <Link to={`/exercises/${exercise.id}`} className={`button`}>
              View Exercise
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
