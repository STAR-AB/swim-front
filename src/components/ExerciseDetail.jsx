import { useParams } from "react-router";
import { exercises } from "../data";
import { useState } from "react";
import "./ExerciseDetail.css";
export default function ExerciseDetail({handelExercices}) {
  //get the parametres from the user
  const { id } = useParams();
  //find the exercise by his id
  const exercise = exercises.find((exercise) => exercise.id === parseInt(id));
  //get the data from the textarea
  const [code, setCode] = useState("");
  //dark mode btn
  const [darkMode, setDarkMode] = useState(false);
  // check btn for  the code 
  const [checked, setChecked] = useState(null);
  //check if the code box is empty and unlock the next exercise 
  const handleCheck = () => {
    if (code.trim() == "") setChecked("error");
    else 
      {setChecked("success");
        // this a callback to mark the exercise as done
        handelExercices(exercise.id)
      }
  };
  const handelReset = () => {
    setCode("");
    setChecked(null);
  };
  const handelCode = (e) => {
    setCode(e.target.value);
    setChecked(null);
  };
  if (!exercise) {
    return <p>Exercise not found</p>;
  }
  return (
    <div className="exercise-detail">
      <div className="detail-layout">
        <div className="info">
          <h1>{exercise.title}</h1>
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

        <div className={`editor ${darkMode ? "code-dark" : "code-light"}`}>
          <pre>You code here :</pre>
          <textarea
            value={code}
            onChange={(e) => handelCode(e)}
            placeholder="Write your solution here..."
          />
          <div className="editor-btns">
            <button onClick={() => setDarkMode(!darkMode)} className="btn-dark">
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button onClick={handelReset} className="btn-reset">
              Reset
            </button>
            <button onClick={handleCheck} className="btn-check">
              Check
            </button>
          </div>
          <div className="msg">
            {checked === "error" && <p className="error">Not yet. Try again.</p>}
            {checked === "success"  && <p className="success">you got it!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
