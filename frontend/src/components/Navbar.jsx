import React from 'react';
import { useAuth } from '../context/authContext';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="bg-white fixed top-0 left-64 right-0 h-16 flex items-center justify-between px-6 border-b border-gray-200 shadow-sm z-10">
      {/* Left: Welcome Message */}
      <div className="flex items-center space-x-2">
        <FaUserCircle className="text-orange-500 text-2xl" />
        <p className="text-orange-600 font-semibold text-lg">
          Welcome, {user?.name || 'Admin'}
        </p>
      </div>

      {/* Right: Logout Button */}
      <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-1 rounded" onClick={logout}>
        Logout
      </button>
    </div>
  );
};

export default Navbar;
