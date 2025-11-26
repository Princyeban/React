import { useNavigate } from "react-router-dom";

export default function Test1(){

    const navigate = useNavigate();
    function handleClick2(){
        navigate("/a")
    }
    function handleClick3(){
        
    }


    return(
        <div>
        <h1>Name ndhuvaa?</h1>
        <button onClick={handleClick2}>Go To 2</button>
        <button onClick={handleClick3}>Go To 3</button>
        </div> 
    );
}


