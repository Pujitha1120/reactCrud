import React from "react";
import {BrowserRouter, Routes, Route,Navigate} from "react-router-dom"
import GetUsers from "./Pages/GetUsers";
import Error from "./Pages/Error";
//import "./index.css";
import AddUsers from "./Pages/AddUsers";
import UpdateUsers from "./Pages/UpdateUsers";
import ImagesFetch from "./Imagesfetch";
import "./image.css";
import Pagination from "./Pagination";


const App = ()=>{
 return (
  <div>
    <Pagination/>
   { /*< <ImagesFetch/>
   BrowserRouter>
    <Routes>
      <Route path="/" element={<GetUsers/>}></Route>
      <Route path="/add" element={<AddUsers/>}></Route>
      <Route path="/edit/:id" element={<UpdateUsers/>}></Route>
      <Route path="*" element={<Navigate to= "/pagenotfound"/>}></Route>
      <Route path="/pagenotfound" element={<Error/>}></Route>
    </Routes>
    </BrowserRouter>*/}
  </div>
 )
} 
export  default App