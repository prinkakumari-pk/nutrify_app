import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
import { UserContext } from '../contexts/UserContext';

export default function Login() {

  const loggedData = useContext(UserContext);

  const [userCreds, setUserCreds] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({
    type: "invisible-msg",
    text: ""
  });

  useEffect(()=>{
    console.log("context");
     
  } )

  const navigate = useNavigate(); // ✅ for redirect after successful login

  function handleInput(event) {
    const { name, value } = event.target;
    setUserCreds((prevState) => ({
      ...prevState,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    axios.post("http://localhost:8000/login", userCreds)
      .then(response => {
        console.log("Login response:", response.data);


        // ✅ Save token to localStorage
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        loggedData.setLoggedUser(response.data)

        setMessage({ type: "success", text: response.data.message || "Login successful!" });

        // Optional: Redirect after short delay
        setTimeout(() => {
          setMessage({ type: "invisible-msg", text: "" });
          navigate("/track"); // Redirect to dashboard or homepage
        }, 1500);
      })
      .catch(error => {
        console.error("Error:", error);

        // Handle different error cases
        if (error.response) {
          const status = error.response.status;
          if (status === 404) {
            setMessage({ type: "error", text: "Invalid credentials." });
          } else if (status === 403) {
            setMessage({ type: "error", text: "Invalid password." });
          } else if (status === 400) {
            setMessage({ type: "error", text: "Bad Request — Check your input." });
          } else {
            setMessage({ type: "error", text: `Error ${status}: ${error.response.data.message || "Something went wrong"}` });
          }
        } else if (error.request) {
          setMessage({ type: "error", text: "No response from server. Check your network." });
        } else {
          setMessage({ type: "error", text: "Unexpected error occurred." });
        }

        // Hide message after 5 seconds
        setTimeout(() => {
          setMessage({ type: "invisible-msg", text: "" });
        }, 5000);
      });
  }

  return (
    <section className='container'>
      <form className='form' onSubmit={handleSubmit}>
        <h1>Login to Your Fitness</h1>

        <input
          className='inp'
          type='email'
          placeholder='Enter Email'
          name="email"
          onChange={handleInput}
          value={userCreds.email}
          required
        />

        <input
          className="inp"
          type='password'
          placeholder='Enter Password'
          name="password"
          onChange={handleInput}
          value={userCreds.password}
          maxLength={8}
          required
        />

        <button className="btn" type="submit">Login</button>

        <p>Don't have an account? <Link to="/register">Register Now</Link></p>

        <p className={message.type}>{message.text}</p>
      </form>
    </section>
  );
}
