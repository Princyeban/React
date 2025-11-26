import { Fragment } from "react";

function Demo1({abc1,abc2,abc3,abc4}) {
    // let a = "yar ithh...!!";
    return(
        <Fragment>
            <div>
                <h1>Hello {abc4.userName} </h1>
                <h2 onClick={abc2}> Prop number 1{abc1} </h2>
                <h2>Prop 3 {abc3}</h2>
                {/* <p>Eppidi irukke..Nalamaa ?</p>  */}
            </div>
        </Fragment> 
    );
    
}

export default Demo1;