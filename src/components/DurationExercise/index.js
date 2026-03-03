import { useState, useEffect } from "react";
import backbutton from "../../assets/backbutton.png"

function DurationExercise ( {name, image, back} ) {
    const [seconds, setSeconds] = useState (0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        let interval = null;

        if (running === true) {
            interval = setInterval (() => {
                setSeconds(secs => secs + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [running]);

    const theTime = () => {
        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;

        if (mins < 10) mins = "0" + mins;
        if (secs < 10) secs = "0" + secs;

        return mins + ":" + secs;
    }
    return (
        <>
            <h1>{name}</h1>
            <img className="visual-aid" src={image} alt={name}/>
            <h2>{theTime()}</h2>
            <div className="buttons">
                <button className="Stop" onClick={() => setRunning(false)}>Stop</button>
                <button className="Start" onClick={() => setRunning(true)}>Start</button>
            </div>
            <button
                className="resetbutton"
                onClick={() => {
                    setRunning(false)
                    setSeconds(0);
                }}
            >
            Reset
            </button>
            <img src={backbutton} alt="back" onClick={back} className="backbutton"/>
        </>
    )
}
export default DurationExercise;