import React from "react";
import "./WhyChoose.css";
// images
import Img1 from "../../../assets/images/hospital/personalize.png";
import Img2 from "../../../assets/images/hospital/trust.png";
import Img3 from "../../../assets/images/hospital/empower.png";

const WhyChoose = () => {
  return (
    <>
      <h1 className="text-center mt-5">Why Choose Us</h1>
      <div className="row why-container">
        <div className="col-md-3">
          <img src={Img1} alt="img1" width={"150px"} />
          <h2>Personalize Excellence</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, nam
            ut! Recusandae adipisci officiis laborum quidem reprehenderit
            similique veritatis consectetur.
          </p>
        </div>
        <div className="col-md-3">
          <img src={Img2} alt="img1" width={"150px"} />
          <h2>Trusted care</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, nam
            ut! Recusandae adipisci officiis laborum quidem reprehenderit
            similique veritatis consectetur.
          </p>
        </div>
        <div className="col-md-3">
          <img src={Img3} alt="img1" width={"150px"} />
          <h2>Empowering Wellness Journey</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, nam
            ut! Recusandae adipisci officiis laborum quidem reprehenderit
            similique veritatis consectetur.
          </p>
        </div>
      </div>
    </>
  );
};

export default WhyChoose;
