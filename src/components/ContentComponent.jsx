import React from 'react'
import Hobby from "../assets/Image/img1.jpg"

export default function ContentComponent() {
    var year=2026
      var title="Hobby List"
      const name="Helly"
      const Type="Studying"
      var isavailable=true
      
  return (
    <div>
        
      <h1>YEAR: {year}</h1>
      <h1>TITLE</h1>
      <h1>{title}</h1>
      <h2>-----------</h2>
      <h3>Name: {name}</h3>
      <h3> Role: {Type}</h3> 
      <p>
        Horse Riding<br></br>
        <img src={Hobby} alt="Hobby" style={{hieght: "100px",width: "200px"}}/><br></br>
        Coding<br></br>
        Swimming<br></br>
        GYM<br></br>
        Internship<br></br>
        Guitar <br></br>
        Book Reading<br></br>
        Website sell<br></br>
        Trip<br></br>
        Designing/Editing<br></br>
        Archery<br></br>
        Shooting<br></br>
        Drawing<br></br>
        Dance<br></br>
        <p>These are the hobbies</p>

      </p>
      <h4>IS AVAILABLE:  {isavailable ? "true" : "false"}</h4>
      </div>
  )
}
