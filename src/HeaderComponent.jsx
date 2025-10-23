import React from "react";
import { useNavigate } from "react-router-dom";
import './HeaderComponent.css';

const HeaderComponent = () => {
  const navigate = useNavigate();

  return (
    <div className="parent">
      <div className="child">
        <div className="addData">
          <button onClick={() => navigate('/add-data')}>Add Data</button>
        </div>
        <div className="viewData">
          <button onClick={() => navigate('/view-data')}>View Data</button>
        </div>
      </div>
    </div>
  );
};

export default HeaderComponent;
