import React from 'react';
import Image from "next/image";
import logo from "../../../../../public/logo.png";

const HeroSection = () => {
  return (
    <div style={{padding:"100px"}}>
      <h1 className="display-4 fw-bold mb-3"><Image src={logo} alt="icon"/></h1>
      <p className="text-muted">Get. Set. Delivered!</p>
      <h2 className="fw-bold text-white mt-4">One tool for your whole team needs</h2>
      <p className="lead text-white mt-3">
        We are lorem ipsum team dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
    </div>
  );
};

export default HeroSection;
