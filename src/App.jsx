import { BrowserRouter, Route, Routes } from "react-router-dom";
// import ToDoApp from "./Todoapp.jsx";
// import ToDoTable from "./ToDoTable.jsx";
// import Demo1 from "./Demo1";
// import Bike from "./Bike";
// import Demo3 from "./Demo3";
// import  Demo2 from "./Demo2";
import Users from "./Users";
import ViewTable from "./Viewtable";
import Editusers from "./Editusers";
import ApiText from "./ApiText";
import Test4 from "./Test4";
import AxiosMethods from "./AxiosMethods";
import Dummy from "./Dummy";


function App() {
  // let a= 10;
  // function f1(){
  //   console.log("Function has been called..");
  // }
  // let arr= [1,2,3,4,5,6,7,8];
  // let user={
  //   userName : "Princy",
  //   userAge :  20, 
  //   userPlace : "TVM"
  // };
  // const {userName : abc, userPlace} = user; // object destructuring
  // console.log(abc);
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Users />} />
          <Route path="/v" element={<ViewTable />} />
          <Route path="/e" element={<Editusers />} /> */}
          {/* <Route path="/" element={< ApiText/>} /> */}
          {/* <Route path="/" element={< AxiosMethods/>} /> */}
          <Route path="/" element={< Dummy/>} />
          {/* <Route path="/" element={< Test4/>} /> */}
        </Routes>
      </BrowserRouter>
        {/* //& The data being passed to the Demo1 component */}
      {/* <Demo1 abc1={a} abc2={f1} abc3={arr} abc4={user} /> */}
      {/* < Bike/> */}
      {/* < Demo3/> */}
      {/* < Demo2/> */}
    </>
  );
}

export default App;
