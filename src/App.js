import { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import StretchExercise from "./components/StretchExercise";
import pushup from "./assets/pushup.png";
import running from "./assets/running.png";
import plank from "./assets/plank.png";
import dwarddog from "./assets/dwarddog.png";
import './App.css';
//Opted for option 1 and added a stretching type to exercises which counts down from a 30 second timer!
function App() {
  const [selectedExercise, setSelectedExercise] = useState();

  function goBack () {
    setSelectedExercise(null);
  }

  let exercises = [
    { name: "Pushups", type: "repetition", image: pushup },
    { name: "Running", type: "duration", image: running },
    { name: "Plank", type: "duration", image: plank },
    { name: "Downward Dog", type: "stretch", image: dwarddog },
]

if (selectedExercise) {
  if (selectedExercise.type === "repetition") {
    return (
      <div className="app">
        <RepetitionExercise name={selectedExercise.name} image={selectedExercise.image} back={goBack} />
      </div>
    );
  }

  if (selectedExercise.type === "duration") {
    return (
      <div className="app">
        <DurationExercise name={selectedExercise.name} image={selectedExercise.image} back={goBack} />
      </div>
    );
  }
  if (selectedExercise.type === "stretch") {
    return (
      <div className="app">
        <StretchExercise name={selectedExercise.name} image={selectedExercise.image} back={goBack} />
      </div>
    );
  }
}

  return (
    <div className="app">
      <h1>Pick an Exercise</h1>
      <div className="exercise-buttons">
      {exercises.map((exsize) => ( 
        <button  className="mapbuttons" key={exsize} onClick={() => setSelectedExercise(exsize)}>{exsize.name}</button>
      ))}
      </div>
    </div>
  )
}

export default App;
