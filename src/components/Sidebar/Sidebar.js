// import React, { useState } from "react";
// import {
//   FaThLarge,
//   FaBoxOpen,
//   FaTools,
//   FaClipboardList,
//   FaChartBar,
//   FaUsers,
//   FaAngleDown
// } from "react-icons/fa";
// import "./Sidebar.css";
// import SupportIcon from "../../assets/support.png";
// import LogoutIcon from "../../assets/logout.png";
// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [openMenu, setOpenMenu] = useState(null);

//   const toggleSidebar = () => setIsOpen(!isOpen);

//   const toggleDropdown = (menu) => {
//     setOpenMenu(openMenu === menu ? null : menu);
//   };

//   return (
//     <div className={`sidebar bg-darkblue text-white ${isOpen ? "open" : ""}`}>
//       <button className="toggle-btn d-lg-none" onClick={toggleSidebar}>☰</button>

//       {/* Mobile Toggle */}
//       {/* <button className="toggle-btn d-lg-none" onClick={toggleSidebar}>☰</button> */}

//       {/* Logo */}
//       <div className="sidebar-logo text-center py-3">
//         <h3 className="logo-text">Vajra</h3>
//       </div>

//       <ul className="list-unstyled sidebar-menu px-3">

//         {/* Dashboard */}
//         <li className="menu-item">
//           <FaThLarge className="menu-icon" />
//           <span>Dashboard</span>
//         </li>

//         {/* Assets Dropdown */}
//         <li className="menu-item" onClick={() => toggleDropdown("assets")}>
//           <FaBoxOpen className="menu-icon" />
//           <span>Assets</span>
//           <FaAngleDown className={`arrow-icon ${openMenu === "assets" ? "rotate" : ""}`} />
//         </li>
//         {openMenu === "assets" && (
//           <ul className="dropdown-list">
//             <li>All Assets</li>
//             <li>Asset Types</li>
//             <li>Asset History</li>
//           </ul>
//         )}

//         {/* Incidents */}
//         <li className="menu-item">
//           <FaTools className="menu-icon" />
//           <span>Incidents</span>
//         </li>

//         {/* Services */}
//         <li className="menu-item">
//           {/* <FaClipboardList className="menu-icon" /> */}
//           <i class="fa-solid fa-gear"></i>
//           <span>Services</span>
//         </li>

//         {/* Request */}
//         <li className="menu-item">
//           <FaChartBar className="menu-icon" />
//           <span>Request</span>
//         </li>

//         {/* Users Dropdown */}
//         <li className="menu-item" onClick={() => toggleDropdown("users")}>
// <i class="fa-solid fa-people-line"></i>
//           <span>Users</span>
//           <FaAngleDown className={`arrow-icon ${openMenu === "users" ? "rotate" : ""}`} />
//         </li>
//         {openMenu === "users" && (
//           <ul className="dropdown-list">
//             <li>User List</li>
//             <li>Roles</li>
//             <li>Permissions</li>
//           </ul>
//         )}

//         {/* Reports Dropdown */}
//         <li className="menu-item" onClick={() => toggleDropdown("reports")}>
//           <FaClipboardList className="menu-icon" />
//           <span>Reports</span>
//           <FaAngleDown className={`arrow-icon ${openMenu === "reports" ? "rotate" : ""}`} />
//         </li>
//         {openMenu === "reports" && (
//           <ul className="dropdown-list">
//             <li>Monthly Report</li>
//             <li>Yearly Report</li>
//             <li>Custom Report</li>
//           </ul>
//         )}
//       </ul>

//       {/* Footer Buttons */}
//       <div className="sidebar-footer px-4 ">
//         <button className="btn btn-outline-light w-100 mb-3">
//               <img src={SupportIcon} alt="support"   className="support-icon"
//  width="20" height="20" />
//               Contact Us</button>
//         <button className="btn btn-outline-light w-100">
//             <img src={LogoutIcon} alt="logout"   className="support-icon"
//  width="20" height="20" />
//         Log Out</button>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
import React, { useState } from "react";
import {
  FaThLarge,
  FaBoxOpen,
  FaTools,
  FaClipboardList,
  FaChartBar,
  FaAngleDown,
} from "react-icons/fa";
import { FaGear, FaPeopleLine } from "react-icons/fa6"; // Better modern icons
import "./Sidebar.css";
import SupportIcon from "../../assets/support.png";
import LogoutIcon from "../../assets/logout.png";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleDropdown = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      {/* Mobile Top Bar: Toggle left, Vajra right */}
      <div className="mobile-header d-lg-none">
        <button className="mobile-toggle-btn" onClick={toggleSidebar}>
          ☰
        </button>
        <h3 className="mobile-header-title">Vajra</h3>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        {/* Logo - Only visible on desktop */}
        <div className="sidebar-logo text-center py-4 d-none d-lg-block">
          <h3 className="logo-text">Vajra</h3>
        </div>

        <ul className="sidebar-menu list-unstyled px-3">
          {/* Dashboard */}
          <li className="menu-item active">
            <FaThLarge className="menu-icon" />
            <span>Dashboard</span>
          </li>

          {/* Assets */}
          <li className="menu-item" onClick={() => toggleDropdown("assets")}>
            <FaBoxOpen className="menu-icon" />
            <span>Assets</span>
            <FaAngleDown
              className={`arrow-icon ${openMenu === "assets" ? "rotate" : ""}`}
            />
          </li>
          {openMenu === "assets" && (
            <ul className="dropdown-list">
              <li>All Assets</li>
              <li>Asset Types</li>
              <li>Asset History</li>
            </ul>
          )}

          {/* Incidents */}
          <li className="menu-item">
            <FaTools className="menu-icon" />
            <span>Incidents</span>
          </li>

          {/* Services */}
          <li className="menu-item">
            <FaGear className="menu-icon" />
            <span>Services</span>
          </li>

          {/* Request */}
          <li className="menu-item">
            <FaChartBar className="menu-icon" />
            <span>Request</span>
          </li>

          {/* Users */}
          <li className="menu-item" onClick={() => toggleDropdown("users")}>
            <FaPeopleLine className="menu-icon" />
            <span>Users</span>
            <FaAngleDown
              className={`arrow-icon ${openMenu === "users" ? "rotate" : ""}`}
            />
          </li>
          {openMenu === "users" && (
            <ul className="dropdown-list">
              <li>User List</li>
              <li>Roles</li>
              <li>Permissions</li>
            </ul>
          )}

          {/* Reports */}
          <li className="menu-item" onClick={() => toggleDropdown("reports")}>
            <FaClipboardList className="menu-icon" />
            <span>Reports</span>
            <FaAngleDown
              className={`arrow-icon ${openMenu === "reports" ? "rotate" : ""}`}
            />
          </li>
          {openMenu === "reports" && (
            <ul className="dropdown-list">
              <li>Monthly Report</li>
              <li>Yearly Report</li>
              <li>Custom Report</li>
            </ul>
          )}
        </ul>

        {/* Footer */}
        <div className="sidebar-footer px-4 pb-4 mt-auto">
          <button className="footer-btn w-100 mb-3">
            <img src={SupportIcon} alt="support" className="footer-icon" />
            Contact Us
          </button>
          <button className="footer-btn w-100">
            <img src={LogoutIcon} alt="logout" className="footer-icon" />
            Log Out
          </button>
        </div>
      </div>

      {/* Dark overlay when sidebar open on mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Sidebar;