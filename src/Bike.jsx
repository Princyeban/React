import { useState } from "react";

export default function Bike(){
    const [pic, SetPic]= useState("https://etimg.etb2bimg.com/photo/63534904.cms");
    function handleChange(){
        if(pic === "car"){
            SetPic("https://etimg.etb2bimg.com/photo/63534904.cms");
        }
        else if(pic === "truck"){
            SetPic("car");
        }
        else {
            SetPic("turck");
        }
    }

    return(
        <div>
            <button onClick ={handleChange}>Change</button>
        </div>
    )
}