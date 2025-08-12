"use client";

import HeroSection from "@/components/Login/HeroSection";
import RegisterForm from "@/components/Login/RegisterForm";

export default function Home() {
  return (
    <main>
      <div
        className="row"
        style={{ backgroundColor: "#320B3D", width: "auto" }}
      >
        {/* Left Side: Login Form */}
        <div className="col-md-6" style={{ backgroundColor: "#320B3D" }}>
          <RegisterForm />
        </div>
        <div className="col-md-6">
          <div className="d-flex vh-100 align-items-center justify-content-center">
            <HeroSection />
          </div>
        </div>

        {/* Right Side: Hero Section */}
        <div className="d-flex align-items-center justify-content-center bg-purple text-white flex-grow-1">
          {/* <HeroSection /> */}
        </div>
      </div>
    </main>
  );
}
