// TopHeader.js
import React from "react";

const TopHeader = ({ onToggleSidebar }) => {
  return (
    <div className="mobile-top-header d-lg-none">
      <button className="header-toggle-btn" onClick={onToggleSidebar}>
        ☰
      </button>
      <h4 className="header-title mb-0">Vajra</h4>
    </div>
  );
};

export default TopHeader;