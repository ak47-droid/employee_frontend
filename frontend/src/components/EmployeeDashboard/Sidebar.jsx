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
import { useAuth } from '../../context/authContext';

const Sidebar = () => {
    const {user} =useAuth()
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
        <NavLink to="/employee-dashboard" className={navLinkClass} end>
          <FaTachometerAlt className="text-orange-500" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to={`/employee-dashboard/profile/${user._id}`} className={navLinkClass}>
          <FaUsers className="text-orange-500" />
          <span>My Profile</span>
        </NavLink>

        <NavLink to={`/employee-dashboard/leaves/${user._id}`} className={navLinkClass}>
          <FaBuilding className="text-orange-500" />
          <span>Leaves</span>
        </NavLink>

        <NavLink to={`/employee-dashboard/salary/${user._id}`} className={navLinkClass}>
          <FaMoneyBillWave className="text-orange-500" />
          <span>Salaries</span>
        </NavLink>

        <NavLink to="/employee-dashboard/setting" className={navLinkClass}>
          <FaCogs className="text-orange-500" />
          <span>Settings</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
