"use client";

import HeroSection from "@/components/UI/Auth/HeroSection";
import LoginForm from "@/components/UI/Auth/LoginForm/LoginForm";
import UnAuthenticatedRoute from "@/components/UnAuthenticatedRoute";

export default function Home() {

  return (
    <UnAuthenticatedRoute>
      <div
        className="row"
        style={{ backgroundColor: "#320B3D", width: "auto" }}
      >
        {/* Left Side: Login Form */}
        <div className="col-md-6" style={{ backgroundColor: "#320B3D" }}>
          <LoginForm />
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
    </UnAuthenticatedRoute>
  );
}
