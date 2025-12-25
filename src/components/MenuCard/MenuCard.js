
import React from "react";
import { Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaArrowRight } from "react-icons/fa";

function IncidentWorkOrderDashboard() {
  // Reusable Incident Card Component
  const IncidentCard = ({ assetName, assetCode, startDate, clearDate }) => (
    <Card
      className="flex-shrink-0 shadow-sm border-0 rounded-4"
      style={{ width: "260px", minHeight: "180px" }}
    >
      <Card.Body className="p-4 position-relative">
        {/* Arrow Circle - Top Right */}
        <div
          className="position-absolute bg-light border rounded-circle d-flex align-items-center justify-content-center"
          style={{
            top: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <FaArrowRight className="text-secondary" size={16} />
        </div>

        {/* Grid Layout: Label : Value */}
        <div
          className="d-grid gap-3"
          style={{
            gridTemplateColumns: "auto 1fr",
            alignItems: "center",
            fontSize: "13.5px",
            marginTop: "8px",
          }}
        >
          <div className="fw-bold text-dark">Asset name :</div>
          <div className="text-dark">{assetName}</div>

          <div className="fw-bold text-dark">Asset code :</div>
          <div className="text-muted">{assetCode}</div>

          <div className="fw-bold text-dark">Start Date :</div>
          <div className="text-dark">{startDate}</div>

          <div className="fw-bold text-dark">Clear Date :</div>
          <div className="text-dark">{clearDate}</div>
        </div>
      </Card.Body>
    </Card>
  );

  return (
    <div className="container-fluid py-4 bg-light">
      {/* Incidents Section */}
      <Card className="mb-4 shadow-sm border-0 rounded-4 overflow-hidden">
        <Card.Header className="bg-info text-white py-4 px-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4">
            <div>
              <h4 className="mb-2 fw-bold">Incident Reported per department</h4>
              <h5 className="mb-0 opacity-90">Department : Anesthesiology</h5>
            </div>
            <div className="text-md-end">
              <div className="mb-1"><strong>Incidents Reported : 5</strong></div>
              <div className="mb-1"><strong>Incidents Open : 20</strong></div>
              <div><strong>Total Downtime : 7 min 22 sec</strong></div>
            </div>
          </div>
        </Card.Header>

        <Card.Body className="p-2 bg-white border-3">
          {/* Anesthesiology Cards - Horizontal Scroll */}
          <div className="d-flex overflow-auto gap-4 pb-2"
          style={{
          gridTemplateColumns: "110px 1fr",  // Fixed width for labels → perfect alignment
          alignItems: "center",              // Vertically center each row
          fontSize: "15.5px",
          lineHeight: "2.0",                 // Consistent and comfortable line height
          marginTop: "5px",
        }}>
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="CT scan"
              assetCode="A001234"
              startDate="18-06-2025"
              clearDate="19-06-2025"
            />
            {/* Add more cards as needed */}
          </div>

          {/* Radiology Department */}
          <div className="bg-info text-white px-4 py-3 rounded-4 mt-2 mb-4">
            <h5 className="mb-0 fw-bold">Department : Radiology</h5>
          </div>

          <div className="d-flex overflow-auto gap-4 pb-4"
           style={{
          gridTemplateColumns: "110px 1fr",  // Fixed width for labels → perfect alignment
          alignItems: "center",              // Vertically center each row
          fontSize: "15.5px",
          lineHeight: "2.0",                 // Consistent and comfortable line height
          marginTop: "5px",
        }}
          
          >
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="CT scan"
              assetCode="A001234"
              startDate="18-06-2025"
              clearDate="19-06-2025"
            />
          </div>
        </Card.Body>
      </Card>
 <Card className="mb-4 shadow-sm border-0 rounded-4 overflow-hidden">
        <Card.Header className="bg-primary text-white py-4 px-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4">
            <div>
              <h4 className="mb-2 fw-bold">Incident Reported per department</h4>
              <h5 className="mb-0 opacity-90">Department : Anesthesiology</h5>
            </div>
            <div className="text-md-end">
              <div className="mb-1"><strong>Incidents Reported : 5</strong></div>
              <div className="mb-1"><strong>Incidents Open : 20</strong></div>
              <div><strong>Total Downtime : 7 min 22 sec</strong></div>
            </div>
          </div>
        </Card.Header>

        <Card.Body className="p-2 bg-white border-3">
          {/* Anesthesiology Cards - Horizontal Scroll */}
          <div className="d-flex overflow-auto gap-4 pb-2"
          style={{
          gridTemplateColumns: "110px 1fr",  // Fixed width for labels → perfect alignment
          alignItems: "center",              // Vertically center each row
          fontSize: "15.5px",
          lineHeight: "2.0",                 // Consistent and comfortable line height
          marginTop: "5px",
        }}>
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="CT scan"
              assetCode="A001234"
              startDate="18-06-2025"
              clearDate="19-06-2025"
            />
            {/* Add more cards as needed */}
          </div>

          {/* Radiology Department */}
          <div className="bg-primary text-white px-4 py-3 rounded-4 mt-2 mb-4">
            <h5 className="mb-0 fw-bold">Department : Radiology</h5>
          </div>

          <div className="d-flex overflow-auto gap-4 pb-4"
           style={{
          gridTemplateColumns: "110px 1fr",  // Fixed width for labels → perfect alignment
          alignItems: "center",              // Vertically center each row
          fontSize: "15.5px",
          lineHeight: "2.0",                 // Consistent and comfortable line height
          marginTop: "5px",
        }}
          
          >
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="Strecher"
              assetCode="A001234"
              startDate="21-08-2025"
              clearDate="26-08-2025"
            />
            <IncidentCard
              assetName="CT scan"
              assetCode="A001234"
              startDate="18-06-2025"
              clearDate="19-06-2025"
            />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default IncidentWorkOrderDashboard;
// import React from 'react';
// import './MenuCard.css';

// const HospitalDashboard = () => {
//   const departments = [
//     {
//       name: 'Anesthesiology',
//       colorClass: 'gradient-cyan-blue',
//       type: 'incident',
//       incidents: { reported: 5, open: 20, downtime: '7 min 22 sec' },
//       assets: [
//         { name: 'Stretcher', code: 'A001234', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'A001235', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'A001236', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'CT scan', code: 'CT00123', start: '18-06-2025', clear: '19-06-2025' },
//       ],
//     },
//     {
//       name: 'Radiology',
//       colorClass: 'gradient-cyan-blue',
//       type: 'incident',
//       incidents: { reported: 5, open: 20, downtime: '7 min 22 sec' },
//       assets: [
//         { name: 'Stretcher', code: 'R001234', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'R001235', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'R001236', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'CT scan', code: 'CT00234', start: '18-06-2025', clear: '19-06-2025' },
//       ],
//     },
//     {
//       name: 'Dermatology',
//       colorClass: 'gradient-blue-dark',
//       type: 'workorder',
//       workorders: { reported: 5, open: 20, downtime: '7 min 22 sec' },
//       assets: [
//         { name: 'Stretcher', code: 'D001234', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'D001235', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'D001236', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'CT scan', code: 'CT00345', start: '18-06-2025', clear: '19-06-2025' },
//       ],
//     },
//     {
//       name: 'Gynecology',
//       colorClass: 'gradient-blue-dark',
//       type: 'workorder',
//       workorders: { reported: 5, open: 20, downtime: '7 min 22 sec' },
//       assets: [
//         { name: 'Stretcher', code: 'G001234', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'G001235', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'Stretcher', code: 'G001236', start: '21-08-2025', clear: '26-08-2025' },
//         { name: 'CT scan', code: 'CT00456', start: '18-06-2025', clear: '19-06-2025' },
//       ],
//     },
//   ];

//   // Separate incidents and work orders
//   const incidentDepartments = departments.filter(dept => dept.type === 'incident');
//   const workOrderDepartments = departments.filter(dept => dept.type === 'workorder');

//   return (
//     <div className="hospital-dashboard-container">
//       <div className="hospital-dashboard-content">
//         {/* Incident Reported per department */}
//         <div className="mt-4">
//           <div className="incident-header-card">
//             <div className="d-flex justify-content-between align-items-center">
//               <h2 className="incident-header-title">Incident Reported per department</h2>
//               <div className="incident-header-stats">
//                 <p className="incident-stat">Incidents Reported : {incidentDepartments.reduce((sum, dept) => sum + dept.incidents.reported, 0)}</p>
//                 <p className="incident-stat">Incidents Open : {incidentDepartments.reduce((sum, dept) => sum + dept.incidents.open, 0)}</p>
//                 <p className="incident-stat">Total Downtime : {incidentDepartments[0]?.incidents.downtime || '0 min 0 sec'}</p>
//               </div>
//             </div>
//           </div>

//           {incidentDepartments.map((dept, idx) => (
//             <div key={idx} className="department-section">
//               <div className={`department-header ${dept.colorClass}`}>
//                 <h3 className="department-title">Department : {dept.name}</h3>
//               </div>

//               {dept.assets.length > 0 && (
//                 <div className="assets-grid">
//                   {dept.assets.map((asset, i) => (
//                     <div key={i} className="asset-card">
//                       <div className="d-flex justify-content-between align-items-center mb-3">
//                         <h4 className="asset-name">Asset name : {asset.name}</h4>
//                         <span className="asset-arrow">▼</span>
//                       </div>
//                       <div className="asset-details">
//                         <p className="asset-detail-item">
//                           <span className="asset-detail-label">Asset code :</span> {asset.code}
//                         </p>
//                         <p className="asset-detail-item">
//                           <span className="asset-detail-label">Start Date :</span> {asset.start}
//                         </p>
//                         <p className="asset-detail-item">
//                           <span className="asset-detail-label">Clear Date :</span> {asset.clear}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Work order Reported per department */}
//         <div className="mt-4">
//           <div className="work-order-header-card">
//             <div className="d-flex justify-content-between align-items-center">
//               <h2 className="work-order-header-title">Work order Reported per department</h2>
//               <div className="work-order-header-stats">
//                 <p className="work-order-stat">Work Orders Reported : {workOrderDepartments.reduce((sum, dept) => sum + dept.workorders.reported, 0)}</p>
//                 <p className="work-order-stat">Work Orders Open : {workOrderDepartments.reduce((sum, dept) => sum + dept.workorders.open, 0)}</p>
//                 <p className="work-order-stat">Total Downtime : {workOrderDepartments[0]?.workorders.downtime || '0 min 0 sec'}</p>
//               </div>
//             </div>
//           </div>

//           {workOrderDepartments.map((dept, idx) => (
//             <div key={idx} className="department-section">
//               <div className={`department-header ${dept.colorClass}`}>
//                 <h3 className="department-title">Department : {dept.name}</h3>
//               </div>

//               {dept.assets.length > 0 && (
//                 <div className="assets-grid">
//                   {dept.assets.map((asset, i) => (
//                     <div key={i} className="asset-card">
//                       <div className="d-flex justify-content-between align-items-center mb-3">
//                         <h4 className="asset-name">Asset name : {asset.name}</h4>
//                         <span className="asset-arrow">▼</span>
//                       </div>
//                       <div className="asset-details">
//                         <p className="asset-detail-item">
//                           <span className="asset-detail-label">Asset code :</span> {asset.code}
//                         </p>
//                         <p className="asset-detail-item">
//                           <span className="asset-detail-label">Start Date :</span> {asset.start}
//                         </p>
//                         <p className="asset-detail-item">
//                           <span className="asset-detail-label">Clear Date :</span> {asset.clear}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HospitalDashboard;
