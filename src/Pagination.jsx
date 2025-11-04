import React, { useEffect, useState } from "react";
import users from "./data.js";


const Pagination = () =>{
    useEffect=()=>{
        
    }

    let recordsPerPage = 10;
    let [pages, setPages] = useState(1) 
    let totalPages = Math.ceil(users.length / recordsPerPage);
    function getRecords(){
        let firstIndex =(pages -1) * totalPages;
        let lastIndex = firstIndex + totalPages;
        return users.slice(firstIndex,lastIndex);
    }
    let prevPage =() =>{
        if(pages > 1){
            setPages(prev=>prev-1)
        }
    }
    let nextPage = ()=>{
        if(pages < totalPages){
            setPages(next=>next+1)
        }
    }
      return (
        <div>
            <ol>
            {getRecords().map (res=>(
                
                    <li>{res.name}</li>
              

            ))}
              </ol>
            <button disabled={pages ===1} onClick={prevPage}>prev</button>
            {pages}of{setPages}
             <button disabled={pages ===totalPages} onClick={nextPage}>next</button>

        </div>
    )
}
export default Pagination