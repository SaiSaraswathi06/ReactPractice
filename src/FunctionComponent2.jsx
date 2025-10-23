import React from "react";
import "./FunctionComponent2.css";

const FunctionComponent2 = () => {
  const Myimage =
    "https://tse4.mm.bing.net/th/id/OIP.863Hnc9k9pLkbwKgMUYprQHaHa?pid=Api&P=0&h=180";

  const Myimage2 =
    "https://tse3.mm.bing.net/th/id/OIP.uuXpM8D1m7WDqKOndhZLyAHaHa?pid=Api&P=0&h=180";

  const Myimage3 = 
    "https://tse1.mm.bing.net/th/id/OIP.0w42T5d8Ah0O_W2Y8vAtswHaHa?pid=Api&rs=1&c=1&qlt=95&w=117&h=117";

    var Mycards = [
    {
      "image": Myimage,
      "Name": "Ferrero Rocher",
      "Cost": "3000"
    },
    {
      "image": Myimage2,
      "Name": "Galaxy",
      "Cost": "500"
    },
    {
        "image" : Myimage3,
        "Name" : "Mr Beast",
        "Cost" : "700"
    },
  ];

  return (
    
    <div className="parent">
      {
        Mycards.map((ele, index) => (
            <div className="card" key={index}>
              <div className="image">
                <img src={ele.image} alt={ele.Name} />
              </div>
              <div className="info">
                <div className="Name">Name : {ele.Name}</div>
                <div className="color">Color : {ele.Color}</div>
              </div>
            </div>
          ))}
    </div>
  );
};

export default FunctionComponent2;