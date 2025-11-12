import {Link} from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from "axios";



export default function Register() {

  const [userDetails, setUserDetails] = useState({
    name:"",
    email:"",
    password:"",
    age:"",
  })

  const  [message, setMessage] = useState({
    type:"invisible-msg",
    text:""

  })

  function handleInput(event){
    setUserDetails((prevState)=>{
      return {...prevState, [event.target.name]:event.target.value}
    })
    
  }

  function handleSubmit(event){
     event.preventDefault();
  console.log(userDetails);

  axios.post("http://localhost:8000/register", userDetails)
  .then(response => {
    setMessage({ type: "success", text: response.data.message });
    setUserDetails({
      name: "",
      email: "",
      password: "",
      age: ""
    });

    setTimeout(() => {
      setMessage({ type: "invisible-msg", text: "dummy" });
    }, 5000);
  })
  .catch(error => {
    console.error("Error:", error);
    setMessage({ type: "error", text: "Registration failed" });
  });
}


  useEffect(()=>{
    console.log(userDetails)

  }, [userDetails])

  return (
    <section className='container'>
        <form className='form' onSubmit={handleSubmit}>
            <h1>Start Your Fitness</h1>

            <input className="inp" required type='name' placeholder='Enter Name' name="name" onChange={handleInput} value={userDetails.name}/>
            <input className='inp' required type='email' placeholder='Enter Email' name="email" onChange={handleInput} value={userDetails.email}/>
            <input className="inp" required maxLength={8} type='password' placeholder='Enter Password' name="password" onChange={handleInput} value={userDetails.password}/>
            <input className='inp' required max={100} min={12} type='number' placeholder='Enter Age' name="age" onChange={handleInput} value={userDetails.age}/>
            <button className="btn">JOIN</button>
            <p>Already Registered ?<Link to="/login"> Login</Link></p>

            <p className={message.type}>{message.text}</p>
        </form>

    </section>
  )
}
