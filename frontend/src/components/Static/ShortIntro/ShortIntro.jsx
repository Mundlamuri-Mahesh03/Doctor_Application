import React from "react";
import ImageHos from "../../../assets/images/hospital/hos.jpg";

const ShortIntro = () => {
  return (
    <>
      <div className="intro-container">
        <div className="row" >
          <div className="col-md-6 img-container">
            <img src={ImageHos} alt="hosimage" className="hos-image" />
          </div>
          <div className="col-md-5 info-container">
            <h1>Mahesh Hospital</h1>
            <h6>A Super Specialty Hospital</h6>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellat
              harum voluptate, laudantium repudiandae vel laboriosam ipsam ad
              vero! Incidunt minus inventore quibusdam rem tempore, quasi aut
            </p>
            <button className="btn btn-primary">Book An Appointment Now</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShortIntro;
