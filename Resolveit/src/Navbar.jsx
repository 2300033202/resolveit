import React from 'react';

const Navbar = ({ username = 'User' }) => {
  const handleLogout = () => {
    window.sessionStorage.clear();
    window.location.replace('/');
  };

  return (
    <nav className="bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-white text-xl md:text-2xl font-bold">
            Grievance Portal
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-white text-sm hidden sm:block">
              Welcome, {username}
            </span>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white font-semibold py-2 px-6 rounded-full transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
