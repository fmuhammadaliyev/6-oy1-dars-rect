import React from "react";

const App = () => {
  return (
    <div className="bigdiv container">
      <div className="card cr1 ">
        <h1 className="h1">Sedans</h1>
        <p className="p1">
          Choose a sedan for its affordability and excellent fuel economy. Ideal
          for cruising in the city or on your next road trip.
        </p>
        <button className=" btn  btn1">Learn More</button>
      </div>
      <div className="card cr2">
        <h1 className="h1">SUV</h1>
        <p className="p1">
          Take an SUV for its spacious interior, power, and versatility. Perfect
          for your next family vacation and off-road adventures.
        </p>
        <button className="btn  btn2">Learn More</button>
      </div>
      <div className="card cr3">
        <h1 className="h1">Luxury</h1>
        <p className="p1">
          Cruise in the best car brands without the bloated prices. Enjoy the
          enhanced comfort of a luxury rental and arrive in style.
        </p>
        <button className=" btn  btn3">Learn More</button>
      </div>
    </div>
  );
};

export default App;
