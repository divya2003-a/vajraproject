// import React from "react";
// import "./Main.css"; // Import the CSS file

// const MonthlyReportBottom = () => {
//   return (
//     <div className="bottom-section">
//       <div className="bottom-header">
//         {/* Left: Vajra Logo Text */}
//         <h3 className="monthly-title">
//           <span className="vajra-text">Vajra</span>
//         </h3>

//         {/* Right: Monthly Report Controls */}
//         <div className="month-section">
//           <h3 className="monthly-title">Monthly Report</h3>

//           {/* Date Chip */}
//           <div className="date-chip">
//             <span>June 2025</span>
//             <i className="fa-regular fa-calendar"></i>
//           </div>

//           {/* Left Arrow */}
//           <div className="arrow-box left-arrow">
//             <i className="fa-solid fa-chevron-left"></i>
//           </div>

//           {/* Right Arrow */}
//           <div className="arrow-box right-arrow">
//             <i className="fa-solid fa-chevron-right"></i>
//           </div>

//           {/* Download Button */}
//           <button className="download-btn">
//             Download PDF <i className="fa-solid fa-download"></i>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MonthlyReportBottom;
'use client'; // If using Next.js App Router, otherwise remove

import React from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { Calendar, Download } from 'lucide-react';

const MonthlyReport = () => {
  // Doughnut data for Assets
  const assetData = [
    { name: 'Working Assets', value: 160, color: '#3B82F6' },
    { name: 'Not Working Assets', value: 30, color: '#EF4444' },
    { name: 'Discarded', value: 10, color: '#6B7280' },
  ];

  // Bar data for Work Orders / Checkouts
  const statusData = [
    { name: 'Open', open: 20, closed: 15 },
    { name: 'Closed', open: 0, closed: 30 },
  ];

  // Horizontal bar data for Incidents by Department
  const incidentData = [
    { department: 'Neonatal Intensive Care Unit', open: 20, closed: 7 },
    { department: 'Radiology', open: 8, closed: 6 },
    { department: 'Nursing Department', open: 10, closed: 8 },
    { department: 'Trauma and Emergency Care', open: 6, closed: 4 },
    { department: 'Oncology', open: 3, closed: 3 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Monthly Report</h1>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
              <Calendar size={20} />
              June 2025
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download size={20} />
              Download PDF
            </button>
          </div>
        </div>

        {/* Grid Layout - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Main Asset Card */}
          <div className="md:col-span-1 lg:col-span-1 bg-white rounded-xl shadow-md p-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Sri Siddhartha Institute of Medical Science</h3>
              <p className="text-sm text-gray-500">Vijayanagar</p>
            </div>
            <div className="flex justify-center mb-6">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={assetData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {assetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-pink-600">200</p>
              <p className="text-lg text-gray-600">Total Asset</p>
            </div>
            <div className="mt-4 flex justify-center gap-6 text-sm">
              {assetData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:col-span-2 lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h4 className="font-semibold text-gray-700 mb-4">Check outs</h4>
              <p className="text-sm text-gray-600">Checked In</p>
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm text-gray-600 mt-2">Checked Out</p>
              <p className="text-2xl font-bold">25</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h4 className="font-semibold text-gray-700 mb-4">Incidents</h4>
              <p className="text-sm text-gray-600">22 Reported</p>
              <p className="text-2xl font-bold text-red-600">Total Downtime</p>
              <p className="text-lg">12 mins 10 sec</p>
              <div className="mt-4">
                <ResponsiveContainer width="100%" height={100}>
                  <BarChart data={statusData}>
                    <Bar dataKey="open" fill="#3B82F6" />
                    <Bar dataKey="closed" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h4 className="font-semibold text-gray-700 mb-4">Work Order</h4>
              <p className="text-sm text-gray-600">17 requested</p>
              <p className="text-lg font-bold">Open</p>
              <p className="text-2xl font-bold">3</p>
              <p className="text-lg font-bold mt-2">Closed</p>
              <p className="text-2xl font-bold">14</p>
              <p className="text-sm text-gray-600 mt-4">Budget spent ₹ 3,00,000</p>
            </div>
          </div>

          {/* Incident Reported Section */}
          <div className="bg-white rounded-xl shadow-md p-6 md:col-span-2 lg:col-span-2">
            <h3 className="text-lg font-bold mb-4">Incident Reported - 12</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart layout="horizontal" data={incidentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="department" type="category" width={150} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="open" fill="#3B82F6" />
                <Bar dataKey="closed" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded" />
                <span>Open</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded" />
                <span>Closed</span>
              </div>
            </div>
          </div>

          {/* Work Order Reported Section (can be added similarly if needed) */}
          {/* Add similar block here if you want the second horizontal chart */}
        </div>
      </div>
    </div>
  );
};

export default MonthlyReport;