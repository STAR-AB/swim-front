import { Routes, Route } from "react-router";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Exercise from "./components/Exercises";
import ExerciseDetail from "./components/ExerciseDetail";
import { progress } from "./data";
import { useState } from "react";
import "./App.css";

export default function App() {
  const [fakeProgress, setFakeProgress] = useState(progress);
  //mark the exercise as done and unlock the next one
  function handelExercices (exerciceID){
    const progfake = fakeProgress.map((prsg)=>( prsg.exercise_id === exerciceID ? {...prsg , "status" : "done"} : prsg));
    setFakeProgress([...progfake, {"exercise_id" : exerciceID + 1 , "status":"pending"}])
  }
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/exercises"
          element={<Exercise progress={fakeProgress } />}
        />
        <Route path="/exercises/:id" element={<ExerciseDetail handelExercices={handelExercices}  />} />
      </Routes>
    </div>
  );
}
