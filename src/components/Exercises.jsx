import { exercises } from "../data";
import { progress } from "../data";
import { Link } from "react-router";
import "./Exercises.css";
export default function Exercises() {
  const getStatus = (exerciseId) => {
    const row = progress.find((prog) => prog.exercise_id === exerciseId);
    if (!row) {
      return "locked";
    }
    return row.status;
  };
  const nb_done = progress.filter((p) => p.status === "done").length;
  const total = exercises.length;
  const percent = (nb_done / total) * 100;
  return (
    <div className="exercise">
      <h1>Exercises</h1>
      <p>
        {nb_done} of {total} served
      </p>
      <div className="bar">
        <div className="bar-fill" style={{ width: `${percent}%` }}></div>
      </div>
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
          {getStatus(exercise.id) == "locked" ? (
            <button className="button-locked" disabled>
              Locked
            </button>
          ) : (
            <Link
              to={`/exercises/${exercise.id}`}
              className={`button`}
              >
              View Exercise
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
