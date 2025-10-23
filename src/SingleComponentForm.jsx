import React from "react";
import "./Form.css";

const SingleComponentForm = () => {


  return (
    <form className="form-container"  >
      <h1 className="form-title">Registration Form</h1>

      <label>Name:</label>
      <input type="text" name="name" onChange={FormData.name} placeholder="Enter your name" />

      <label>E-mail:</label>
      <input type="email" name="email" placeholder="Enter your email" />

      <label>Address:</label>
      <input type="text" name="address" placeholder="Enter your address" />

      <label>Branch:</label>
      <input type="text" name="branch" placeholder="Enter your Branch name" />

      <label>Section:</label>
      <input type="text" name="section" placeholder="Enter your Section" />

      <label>Roll No:</label>
      <input type="text" name="rollNo" placeholder="Enter your Rollno" />

      <button type="submit" className="submit-btn" onClick={handleClick}>
        Submit
      </button>
    </form>
  );
};

export default SingleComponentForm;
