import React from "react";
import FacilityData from "./FacilityData.json";
import "./Facility.css";

const Facilities = () => {
  return (
    <>
      <h1 className="facilityHeading">Facilites</h1>
      <div className="facility-container">
        {FacilityData.map((data, i) => (
          <div className="card">
            <i className={`${data.icon} card-img-top`}></i>
            <div className="card-body">
              <div className="card-title">{data.title}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Facilities;
