import { useState } from "react";
import backbutton from "../../assets/backbutton.png"

function RepetitionExercise ({ name, image, back }) {
    const [rep, setRep] = useState(0);
    return (
        <>
        <h1>{name}</h1>
        <img className="visual-aid" src={image} alt={name}/>
        <h2>{rep}</h2>
        <div className="buttons">
            <button 
            className="Minus" 
            onClick={() => {
                if (rep > 0) {
                    setRep(rep - 1);
                }}}
            >
            -
            </button>
            <button className="Plus" onClick={() => setRep(rep + 1) }>+</button>
        </div>
        <button className="resetbutton" onClick={() => setRep(0)}>Reset</button>
        <img src={backbutton} alt="back" onClick={back} className="backbutton" />
        </>
    )


}

export default RepetitionExercise