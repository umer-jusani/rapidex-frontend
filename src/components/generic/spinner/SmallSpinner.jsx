import React from "react";

const SmallSpinner = () => {
  return (
    <div
      className="spinner-border spinner-border-sm text-primary"
      role="status"
      style={{ width: "1rem", height: "1rem" }}
    >
      <span className="visually-hidden">Loading...</span>
    </div>
  );
};

export default SmallSpinner;