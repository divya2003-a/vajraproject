import React from 'react';
import './Card.css';
import HospitalDashboard from '../MenuCard/MenuCard';

const DashboardCards = () => {
  return (
    <div className="dashboard-container">
      {/* Card 1: Check outs - 2 rows */}
      <div className="card checkouts-card">
        <div className="card-title">Check outs</div>
        <div className="card-content">
          <div className="card-row">
            <div className="card-label">Checked in</div>
            <div className="card-value">0</div>
          </div>
          <div className="card-row">
            <div className="card-label">Checked Out</div>
            <div className="card-value">25</div>
          </div>
        </div>
      </div>

      {/* Card 2: Incidents - 5 rows */}
      <div className="card incidents-card">
        <div className="card-title">Incidents</div>
        <div className="card-content">
          <div className="card-row">
            <div className="card-label">Reported</div>
            <div className="card-value">22</div>
          </div>
          <div className="card-row">
            <div className="card-label">Total downtime</div>
            <div className="card-value">12 mins 10 sec</div>
          </div>
          <div className="card-row">
            <div className="card-label">Closed</div>
            <div className="card-value">19</div>
          </div>
          <div className="card-row">
            <div className="card-label">Open</div>
            <div className="card-value">3</div>
          </div>
          <div className="card-row">
            <div className="card-label">Budget spent</div>
            <div className="card-value">$3,000</div>
          </div>
        </div>
      </div>

      {/* Card 3: Work Order - 4 rows */}
      <div className="card workorder-card">
        <div className="card-title">Work Order</div>
        <div className="card-content">
          <div className="card-row">
            <div className="card-label">Requested</div>
            <div className="card-value">17</div>
          </div>
          <div className="card-row">
            <div className="card-label">Closed</div>
            <div className="card-value">14</div>
          </div>
          <div className="card-row">
            <div className="card-label">Open</div>
            <div className="card-value">3</div>
          </div>
          <div className="card-row">
            <div className="card-label">Budget spent</div>
            <div className="card-value">$3,000</div>
          </div>
        </div>
      </div>
            {/* <HospitalDashboard/> */}

    </div>
    
  );
};

export default DashboardCards;