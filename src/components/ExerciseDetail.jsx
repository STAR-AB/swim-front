import { useParams, Link } from "react-router";
import { exercises } from "../data";
import { useState } from "react";
import "./ExerciseDetail.css";
export default function ExerciseDetail({ completeExercise, progress }) {
  // Get the id from the URL. It is text, for example "4"
  const { id } = useParams();
  // Find the exercise. parseInt changes "4" into the number 4
  const exercise = exercises.find((item) => item.id === parseInt(id));
  // The code written in the textarea
  const [code, setCode] = useState("");
  // true: dark editor, false: light editor
  const [darkMode, setDarkMode] = useState(false);
  // Result of the check: null (not checked yet), "error" or "success"
  const [result, setResult] = useState(null);
  // The id in the URL does not exist, for example /exercises/99
  if (!exercise) {
    return <p>Exercise not found</p>;
  }
  const inprogress = progress.find((p) => p.exercise_id === parseInt(id));
  if (!inprogress) {
    const pending = progress.find((p) => p.status === "pending");
    return (
      <div>
        <h1>this exercise still locked pleas finish the fist ones !!</h1>
        <Link to={`/exercises/${pending.exercise_id}`} className="button">
          back to {pending.exercise_id}
        </Link>
      </div>
    );
  } else {
    // Fake check: any text is accepted, an empty box is an error.
    // The real grader will replace it later
    const handleCheck = () => {
      if (code.trim() == "") setResult("error");
      else {
        setResult("success");
        // Function received from App: marks it as done and unlocks the next one
        completeExercise(exercise.id);
      }
    };
    // Empty the box and remove the message
    const handleReset = () => {
      setCode("");
      setResult(null);
    };
    // Save what the student types, and remove the old message
    const handleCodeChange = (e) => {
      setCode(e.target.value);
      setResult(null);
    };
    return (
      <div className="exercise-detail">
        <div className="detail-layout">
          {/* Left side: the subject */}
          <div className="info">
            <h1>{exercise.title}</h1>
            <Link to={`/lesson/${exercise.lesson_id}`} className="button" >Read the lesson first</Link>
            <p>
              <strong>Position:</strong> {exercise.position}
            </p>
            <p>
              <strong>Level:</strong> {exercise.level}
            </p>
            <p>
              <strong>Description:</strong> {exercise.description}
            </p>
            <p>
              <strong>Subject:</strong> {exercise.subject}
            </p>
            <p>
              <strong>Prototype:</strong>
            </p>
            <pre className="expected">{exercise.prototype}</pre>

            <p>
              <strong>Example input:</strong>
            </p>

            <pre className="expected">{exercise.example_input}</pre>

            <p>
              <strong>Expected output:</strong>
            </p>

            <pre className="expected">{exercise.expected_output}</pre>
          </div>

          {/* Right side: the code box, the buttons and the message */}
          <div className={`editor ${darkMode ? "code-dark" : "code-light"}`}>
            <pre>You code here :</pre>
            <textarea
              value={code}
              onChange={(e) => handleCodeChange(e)}
              placeholder="Write your solution here..."
            />
            <div className="editor-btns">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="btn-dark"
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>
              <button onClick={handleReset} className="btn-reset">
                Reset
              </button>
              <button onClick={handleCheck} className="btn-check">
                Check
              </button>

              <Link to={`/exercises`} className={`button`}>
                back to list
              </Link>
            </div>
            <div className="msg">
              {result === "error" && (
                <p className="error">Not yet. Try again.</p>
              )}
              {result === "success" && <p className="success">you got it!</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }
}
