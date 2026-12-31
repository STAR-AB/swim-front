import { Routes, Route } from "react-router";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import LessonDetail from "./components/LessonDetail";
import Exercises from "./components/Exercises";
import ExerciseDetail from "./components/ExerciseDetail";
import { fakeProgress, exercises } from "./data";
import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  // The progress lives here because both pages need it:
  // Exercises reads it, ExerciseDetail changes it
  const [progress, setProgress] = useState(() => {
    const saveprog = localStorage.getItem("progress");
    if (saveprog) {
      return JSON.parse(saveprog);
    }
    return fakeProgress;
  });
  // Mark the exercise as done and unlock the next one
  function completeExercise(exerciseId) {
    // Copy all the rows, and change only the status of this exercise
    const updatedProgress = progress.map((row) =>
      row.exercise_id === exerciseId ? { ...row, status: "done" } : row,
    );
    // Look for the next exercise: does it already have a row?
    const nextRow = progress.find((row) => row.exercise_id === exerciseId + 1);
    // Unlock the next exercise only if it exists and has no row yet
    if (exercises.length >= exerciseId + 1 && !nextRow) {
      setProgress([
        ...updatedProgress,
        { exercise_id: exerciseId + 1, status: "pending" },
      ]);
    } else
      // Nothing to unlock: save only the "done" status
      setProgress(updatedProgress);
  }
  useEffect(() => {
    localStorage.setItem("progress", JSON.stringify(progress));
  }, [progress]);
  return (
    <div className="App">
      {/* Outside Routes, so it stays on every page */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exercises" element={<Exercises progress={progress} />} />
        <Route path="/exercises/:id" element={
            <ExerciseDetail
              completeExercise={completeExercise}
              progress={progress}
            />
          }
        />
        <Route path="/lesson/:id" element={<LessonDetail/>}/>
      </Routes>
    </div>
  );
}
