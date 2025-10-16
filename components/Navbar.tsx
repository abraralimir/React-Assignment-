
import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavbarProps {
  userName: string;
}

const Navbar: React.FC<NavbarProps> = ({ userName }) => {
  const activeLinkStyle = {
    color: '#3b82f6', // blue-500
    borderBottom: '2px solid #3b82f6'
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-slate-800">ProfileApp</h1>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <NavLink 
              to="/profile" 
              className="text-gray-500 hover:text-blue-500 font-medium transition duration-150 ease-in-out pb-1"
              style={({ isActive }) => isActive ? activeLinkStyle : {}}
            >
              My Profile
            </NavLink>
            <NavLink 
              to="/profile-form" 
              className="text-gray-500 hover:text-blue-500 font-medium transition duration-150 ease-in-out pb-1"
              style={({ isActive }) => isActive ? activeLinkStyle : {}}
            >
              Edit Profile
            </NavLink>
          </nav>
          <div className="flex items-center">
             <span className="text-gray-600 mr-4 hidden sm:block">Welcome, {userName.split(' ')[0]}</span>
             <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
                {userName.charAt(0).toUpperCase()}
             </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
