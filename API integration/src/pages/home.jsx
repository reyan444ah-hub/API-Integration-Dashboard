import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate()
    function handle() {
        
        navigate("/login")
        
    }   
    return(
        <>
        <div className="home">
            <h1>Welcome!</h1>
            <p> To start your journy with us. Click Here</p>
            <button onClick={handle}>Get started </button>

        </div>
        </>
    )
    
}