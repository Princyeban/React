import { useState,useRef } from "react";

export default function Demo2(){
    const [count1, setCount1] = useState(1);
    const count2 = useRef(0);
    let count3 = 1000;
    function changeCount1(){
        setCount1(count1 + 1);
    }

    function changeCount2(){
        count2.current ++;
    }

    function changeCount3(){
        count3 ++;
        console.log(count3);
        
    }

    return(
        <>
        <h1>Hello...</h1>
        <button onClick={changeCount1}>UseState Count1 Value : {count1}</button>
        <button onClick={changeCount2}>UseRef Count2 Value : {count2.current}</button>
        <button onClick={changeCount3}>let Count3 Value : {count3}</button>
        </>
    )
}