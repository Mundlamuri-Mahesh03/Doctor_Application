import React from "react";

const Topbar = () => {
  return (
    <>
      <div className="topbar-container">
        <h6>
          <i className="fa-solid fa-phone-volume"></i> Emergency Call:1234567890
        </h6>
        <h6>
          <i className="fa-solid fa-clock"></i>10:00 AM to 10:00 PM
        </h6>
        <h6>
          <i className="fa-solid fa-envelope"></i>test@123.com
        </h6>
      </div>
    </>
  );
};

export default Topbar;
