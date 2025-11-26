import { useState } from "react";

export default function Demo3(){
    const [light, setLight] = useState("green");
    function handleChange(){
        if (light=== "red"){
            setLight("green");

        }else{
            setLight("red");

        }
    }
    return(
        <div>
            <button onClick={handleChange} style={{backgroundColor: light}}> Click Me</button>
            { light === "red" ? <h1 style= {{color : light}}> The Car must Stop !!! </h1> : <h1 style={{color : light}}> The Car can Go....</h1>}
        </div>
    )
}