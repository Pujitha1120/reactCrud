import axios from'axios'
import React,{useEffect,useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';

let UpdateUsers =()=>{
    let {id} = useParams();
    let [values,setValues]=useState({username:"",name:"",email:""});
   
    console.log(values);
    useEffect(()=>{
        axios.get('http://localhost:2003/users/${id}', values)
        .then(res=>setValues(res.data))
    },[]);
    let navigate = useNavigate();
    console.log(values);
    let change = (e)=>{
        setValues({...values,[e.target.name]:e.target.value})
    }
    function UpdateUsers(e){
        e.preventDefault()
        axios.put(`http://localhost:2003/users/${id}`,values)
        .then(()=>navigate("/"))
    }
    return(
        <>
        <h1>Welcome to Edit Page</h1>
        <form action="">
                <input type="text" placeholder='Enter your name' name="name" value={values.name}onChange={change}/>
                <input type="text" placeholder='Enter your username' name="username"value={values.username} onChange={change} />
                <input type="text" placeholder='Enter your email' name="email"value={values.email}onChange={change} />
               <br />
                <button id="submit" onClick={sendUser}>submit</button>
        </form>
        </>
    )
}

export default UpdateUsers