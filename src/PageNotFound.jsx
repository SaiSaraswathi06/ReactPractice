import React from "react";
import { Link } from "react-router-dom";
const PageNotFound = () =>{
    return(
        <>
        <div>
            <h1>PAGE NOT FOUND 404</h1>
            <Link to="/Contact">Go to Contact</Link>
            <br/>
            <Link to="/Home">Go to Home</Link>
        </div>
        </>
    )
}
export default PageNotFound