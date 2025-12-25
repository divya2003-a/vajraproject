
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

import "./Dashboard.css";
import DashboardCards from "../Cards/Cards";
import IncidentWorkOrderDashboard from "../MenuCard/MenuCard";
import IncidentChart from "../Graph/Graph";
import WorkGraph from "../Graph/WorkGraph";

const pieData = [
  { name: "Working Assets", value: 150 },
  { name: "Not Working Assets", value: 43 },
  { name: "Discarded", value: 7 },
];

const COLORS = ["#102a5b", "#631520", "#8CA9FF"];

const barData = [
  { category: "Incidents", Open: 19, Closed: 3 },
  { category: "Work Order", Open: 3, Closed: 14 },
  { category: "Check Outs", Open: 25, Closed: 0 },
];

const Dashboard = () => {
  return (
    <div className="dashboard-page container-fluid px-3 px-md-5 py-4">

      {/* TOP 3 SECTION - DESKTOP: 3 COLUMNS */}
      <div className="row top-section">

        {/* HEADER */}
        <div className="col-lg-4 col-md-4 col-12 section-col">
          <div className="header-card d-flex align-items-center">
            <div className="text-box">
              
              {/* FIRST ROW */}
              <div className="d-flex align-items-center mb-2">
                <div className="icon-wrapper" style={{width: "60px", marginRight: "40px"}}>
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h-4m-6 0H5" />
                  </svg>
                </div>
                
                <h4 className="mb-0 title-text">Sri Siddhartha institute of medical science</h4>
              </div>

              {/* SECOND ROW */}
              <div className="d-flex align-items-center">
                <div className="icon-wrapper d-flex align-items-center justify-content-center" 
                      style={{width: "30px", marginRight: "40px", fontSize: "30px"}}>
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                
                <h4 className="mb-0 location-text">Vijayanagar</h4>
              </div>

            </div>
          </div>
        </div>

        {/* PIE CHART */}
     {/* PIE CHART */}
<div className="col-lg-4 col-md-4 col-12 section-col">
  <div className="white-card inner-card p-0">
    
    {/* TWO COLUMNS LAYOUT */}
    <div className="row h-100 g-0 align-items-center">
      
      {/* LEFT COLUMN: PIE CHART */}
      <div className="col-12 col-md-6 h-100 d-flex justify-content-center align-items-center p-3" style={{ backgroundColor:"white" }}>
        <div className="w-100" style={{ height: "220px"}}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius="55%"
                outerRadius="100%"
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* RIGHT COLUMN: LEGEND */}
    <div className="col-12 col-md-6 h-100 d-flex flex-column justify-content-center align-items-start p-2 rounded-end">
  <div className="legend-item d-flex align-items-center mb-4">
    <span className="square working me-2"></span>
    <span className="fs-6">Working Assets</span>
  </div>
  
  <div className="legend-item d-flex align-items-center mb-4">
    <span className="square not-working me-2"></span>
    <span className="fs-6">Not Working Assets</span>
  </div>
  
  <div className="legend-item d-flex align-items-center">
    <span className="square discarded me-2"></span>
    <span className="fs-6">Discarded</span>
  </div>
</div>
      
    </div>
    
  </div>
</div>




        {/* BAR CHART */}
        <div className="col-lg-4 col-md-4 col-12 section-col">
          <div className="white-card inner-card">
            <div className="bar-chart-container">
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Open" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="Closed" fill="#22C55E" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* TOTAL ASSET CARDS */}
     <div className="row row-cols-1 row-cols-md-3 g-3 mt-3">
  <div className="col">
    <div className="big-card pink-card shadow-sm d-flex flex-column justify-content-center align-items-center p-2 h-60">
      <h4 className="mb-3 fs-5">Total Asset</h4>
      <h1 className="display-6 fw-bold">200</h1>
    </div>
  </div>

  <div className="col">
    <div className="big-card orange-card shadow-sm d-flex flex-column justify-content-center align-items-center p-2 h-60">
      <h4 className="mb-3 fs-5">Not working Asset</h4>
      <h1 className="display-6 fw-bold">100</h1>
    </div>
  </div>

  <div className="col">
    <div className="big-card purple-card shadow-sm d-flex flex-column justify-content-center align-items-center p-2 h-60">
      <h4 className="mb-3 fs-5">Total Downtime</h4>
      <h1 className="display-6 fw-bold">35 mins 21 sec</h1>
    </div>
  </div>
  {/* <DashboardCards/> */}

</div>
<IncidentChart/>
<WorkGraph/>
<DashboardCards/>
<IncidentWorkOrderDashboard/>

    </div>
  );
};

export default Dashboard;