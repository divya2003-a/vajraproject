import React, { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import Dashboard from "./components/Dashboard/Dashboard";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleOverlayClick = () => {
    if (sidebarOpen) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {sidebarOpen && (
        <div 
          className="sidebar-overlay d-lg-none" 
          onClick={handleOverlayClick}
        />
      )}

      <div className={`main-content w-100 ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Header toggleSidebar={toggleSidebar} />

        <div className="content">
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

export default App;
