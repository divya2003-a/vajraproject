
import React from "react";
import "./Header.css"; // Make sure to save the CSS below in Header.css
import Dashboard from "../Dashboard/Dashboard";

const Header = () => {
  return (
    <div className="main-header">
      {/* TOP ROW */}
      <div className="top-header">
        {/* Left Section */}
        <div className="left-part">
          <i className="fa-solid fa-arrow-left back-icon"></i>

          <h2 className="title">
            Reports <span className="subtitle">/ Bio Medical</span>
          </h2>
        </div>

        {/* Right Section */}
        <div className="right-part">
          <div className="chip">
            <span className="chip-circle">NB</span>
            <span>Non Bio Medical</span>
          </div>

          <div className="chip dropdown-chip">
            Vijayanagar <i className="fa-solid fa-chevron-down"></i>
          </div>

          <div className="round-icon">
            <i className="fa-solid fa-border-all"></i>
          </div>

          <div className="round-icon">
            <i className="fa-regular fa-bell"></i>
          </div>

          <div className="avatar">A</div>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="bottom-section">
      <div className="bottom-header">
        {/* Left: Vajra Logo Text */}
        <h3 className="monthly-title">
          <span className="vajra-text">Vajra</span>
        </h3>

        {/* Right: Monthly Report Controls */}
        <div className="month-section">
          <h3 className="monthly-title">Monthly Report</h3>

          {/* Date Chip */}
          <div className="date-chip">
            <span>June 2025</span>
            <i className="fa-regular fa-calendar"></i>
          </div>

          {/* Left Arrow */}
          <div className="arrow-box left-arrow">
            <i className="fa-solid fa-chevron-left"></i>
          </div>

          {/* Right Arrow */}
          <div className="arrow-box right-arrow">
            <i className="fa-solid fa-chevron-right"></i>
          </div>

          {/* Download Button */}
          <button className="download-btn">
            Download PDF <i className="fa-solid fa-download"></i>
          </button>
        </div>
      </div>
    </div>
    {/* <Dashboard/> */}

    
    </div>
  );
};

export default Header;