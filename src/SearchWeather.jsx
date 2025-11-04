import React, { useState } from "react"
let SearchWeather =()=>{
    let[Weather,setWeather]=useState();
    let[change,setChange]=useState("")
    let api ={
        key:"0d60833944a6c1faa4b2d73889dc2577",
        url:"https://api.openweathermap.org/data/2.5/weather",
    };
    function getWeather(){
        fetch(`${api.url}?q=${change}&appid=${api.key}`~)
    }

}