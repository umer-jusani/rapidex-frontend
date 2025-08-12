"use client";

import { ProfileMenus } from "@/shared/constant/constant";
import "./ThreeDotDropdown.css";

const ThreeDotDropdown = ({ setAnchorEl, anchorEl, dropdownList }) => {
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuClick = (action) => {
    console.log("Menu clicked:", action);
    handleClose();
    // Add your action handling logic here
  };

  if (!anchorEl) return null;

  return (
    <div className="dropdown-overlay" onClick={handleClose}>
      <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
        {dropdownList.map((item) => (
          <div
            key={item.id}
            className="dropdown-item"
            onClick={() => handleMenuClick(item.action)}
          >
            <i className={item.icon}></i>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreeDotDropdown;
