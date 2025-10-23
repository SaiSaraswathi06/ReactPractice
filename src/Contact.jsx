import React from "react";
import { Link } from "react-router-dom";
const Contact = () =>{
    function Change(){
        window.location.href="/Home";
    }
    return(
        <>
        <div>
            <h1>Contact Page</h1>
            <button onClick={Change}>Go to Home</button>
            <Link to="/PageNotFound">Go To PageNotFound</Link>
        </div>
        </>
    )
}
export default Contact