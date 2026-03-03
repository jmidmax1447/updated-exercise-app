import { useState, useEffect } from "react";
import backbutton from "../../assets/backbutton.png"

function StretchExercise({ name, image, back }) {
    const [seconds, setSeconds] = useState(30);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        let interval = null;

        if (running === true) {
            interval = setInterval(() => {
                setSeconds(secs => {
                    if (secs <= 1) {
                        setRunning(false);
                        return 0;
                    }
                    return secs - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [running]);

    return (
        <>
            <h1>{name}</h1>
            <img className="visual-aid" src={image} alt={name}/>
            <h2 className="stretch">{seconds}</h2>
            <div className="buttons">
                <button className="Stop" onClick={() => setRunning(false)}>Stop</button>
                <button className="Start" onClick={() => setRunning(true)}>Start</button>
            </div>
            <button
                className="resetbutton"
                onClick={() => {
                    setRunning(false);
                    setSeconds(30);
                }}
            >
                Reset
            </button>
            <img src={backbutton} alt="back" onClick={back} className="backbutton" />
        </>
    )
}

export default StretchExercise;