import axios from'axios'
import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';

const AddUsers = ()=>{
    let[values, setValues]=useState({name:"",username:"",email:""});
    let change = (e) =>{
        setValues({...values,[e.target.name]:e.target.value})
    }
    let navigate = useNavigate();
    console.log(values);

    function sendUser(e){
        e.preventDefault();
        axios.post(`http://localhost:2003/users`, values)
        .then(()=>navigate("/"))
    }
    return(
        <div>
            <h1>Welcome to Address page</h1>
            <form action="">
                <input type="text" placeholder='Enter your name' name="name"onChange={change} />
                <input type="text" placeholder='Enter your username' name="username"onChange={change} />
                <input type="text" placeholder='Enter your email' name="email"onChange={change} />
                <button onClick={sendUser}>submit</button>
            </form>
        </div>
    )
    
}
export default AddUsers
