import React, { useEffect, useState } from "react";
import axios from 'axios'
let GetUsers =()=>{
    let [users,setUsers]=useState([])
    useEffect(() => {
        axios.get("http://localhost:2003/users").then(res=>setUsers(res.data))
    
    },[])
    function deletes(id){
        console.log(id)
        axios.delete(`http://localhost:2003/users/${id}`)
        .then(res=>console.log(res.data));
        
    }
    return (
        <div>
         <h1>Welcome to Crud Operations</h1>
         <button>Add +</button>
         <table border={1}>
         <thead>
            <tr >
                <th>Id</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Operations</th>
            </tr>
         </thead>
         <tbody>
            {users.map((users,ind) =>{
                return (
                    <tr key={users.id}>
                        <td>{ind+1}</td>
                        <td>{users.name}</td>
                        <td>{users.username}</td>
                        <td>{users.email}</td>
                        <td>
                            <Link to={`/edit/${users.id}`}><button>Edit</button></Link>
                            <button onClick={()=> deletes(`${users.id}`)}>🗑️ Delete</button>
                            </td>
                    </tr>
                )
            })}
         </tbody>
         </table>
        </div>
    )
}
export default GetUsers