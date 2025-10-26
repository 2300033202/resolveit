import React, { Component } from 'react';
import { FaHome, FaPlusSquare, FaRegFileAlt, FaUser } from 'react-icons/fa';

class DashBoard extends Component {
  goToComplaints = () => {
    window.location.replace("/complaints");
  };

  logout = () => {
    window.location.replace("/");
  };

  render() {
    return (
      <div className="max-w-full md:max-w-[650px] lg:max-w-[700px] w-[98vw] mx-auto mt-8 md:mt-14 bg-white rounded-t-3xl rounded-b-2xl shadow-lg p-5 md:p-7 lg:p-10 flex flex-col items-center relative min-h-[260px] md:min-h-[340px] overflow-hidden font-inter">
        <div className="absolute top-3 right-4 z-10">
          <button
            className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white text-xs md:text-sm font-semibold py-1 px-3 md:py-1.5 md:px-3.5 rounded-full shadow-sm hover:bg-gradient-to-r hover:from-pink-500 hover:via-yellow-400 hover:to-purple-600 transition-colors"
            onClick={this.logout}
          >
            Logout
          </button>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-center mt-5 md:mt-8 mb-4 md:mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <button
          className="w-[95%] md:w-[90%] max-w-[400px] md:max-w-[380px] bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-3xl py-3 md:py-4 text-base md:text-lg font-bold my-3 md:my-4 shadow-md hover:bg-gradient-to-r hover:from-pink-500 hover:via-yellow-400 hover:to-purple-600 hover:shadow-lg transition-all"
          onClick={this.goToComplaints}
        >
          Submit Complaint
        </button>
        <nav className="w-full max-w-[700px] border-t-2 border-pink-500 bg-white rounded-b-2xl mt-4 md:mt-5 flex justify-around items-center h-[45px] md:h-[59px]">
          <a href="/dashboard"
            className="flex flex-col items-center flex-1 pt-2 pb-1 text-purple-700 text-xs md:text-sm font-medium hover:text-pink-500 hover:font-bold transition-colors active:text-pink-500 active:font-bold">
            <span className="text-lg md:text-xl mb-0.5"><FaHome /></span>
            <span className="text-[10px] md:text-xs">Dashboard</span>
          </a>
          <a href="/complaints"
            className="flex flex-col items-center flex-1 pt-2 pb-1 text-purple-700 text-xs md:text-sm font-medium hover:text-pink-500 hover:font-bold transition-colors">
            <span className="text-lg md:text-xl mb-0.5"><FaPlusSquare /></span>
            <span className="text-[10px] md:text-xs">Submit Complaint</span>
          </a>
          <a href="/mycomplaints"
            className="flex flex-col items-center flex-1 pt-2 pb-1 text-purple-700 text-xs md:text-sm font-medium hover:text-pink-500 hover:font-bold transition-colors">
            <span className="text-lg md:text-xl mb-0.5"><FaRegFileAlt /></span>
            <span className="text-[10px] md:text-xs">My Complaints</span>
          </a>
          <a href="/profile"
            className="flex flex-col items-center flex-1 pt-2 pb-1 text-purple-700 text-xs md:text-sm font-medium hover:text-pink-500 hover:font-bold transition-colors">
            <span className="text-lg md:text-xl mb-0.5"><FaUser /></span>
            <span className="text-[10px] md:text-xs">Profile</span>
          </a>
        </nav>
      </div>
    );
  }
}

export default DashBoard;
