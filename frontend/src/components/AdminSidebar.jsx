import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCogs
} from 'react-icons/fa';

const AdminSidebar = () => {
  const navLinkClass = ({ isActive }) =>
    `flex items-center space-x-3 px-4 py-2 rounded-lg font-medium transition duration-200 ${
      isActive
        ? 'bg-orange-500 text-white'
        : 'text-gray-700 hover:bg-orange-100 hover:text-orange-600' 
    }`;

  return (
    <div className="bg-white text-gray-800 h-screen fixed left-0 top-0 w-64 shadow-lg border-r border-gray-200">
      {/* Sidebar Header */}
      <div className="px-6 py-5 text-2xl font-bold text-orange-600 border-b border-gray-200">
        Employee Mgmt
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex flex-col px-3 py-4 space-y-2" >
        <NavLink to="/admin-dashboard" className={navLinkClass} end>
          <FaTachometerAlt className="text-orange-500" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin-dashboard/employees" className={navLinkClass}>
          <FaUsers className="text-orange-500" />
          <span>Employees</span>
        </NavLink>

        <NavLink to="/admin-dashboard/departments" className={navLinkClass}>
          <FaBuilding className="text-orange-500" />
          <span>Departments</span>
        </NavLink>

        <NavLink to="/admin-dashboard/leaves" className={navLinkClass}>
          <FaCalendarAlt className="text-orange-500" />
          <span>Leaves</span>
        </NavLink>

        <NavLink to="/admin-dashboard/salary/add" className={navLinkClass}>
          <FaMoneyBillWave className="text-orange-500" />
          <span>Salaries</span>
        </NavLink>

        <NavLink to="/admin-dashboard/setting" className={navLinkClass}>
          <FaCogs className="text-orange-500" />
          <span>Settings</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default AdminSidebar;
