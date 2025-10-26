import React, { Component } from "react";
import { FaHome, FaPlusSquare, FaRegFileAlt, FaUser, FaCheckCircle, FaRegClock, FaSearch } from "react-icons/fa";
import { getSession } from './api';

function ComplaintStepper({ timeline }) {
  // Configure main steps in order
  const STEPS = [
    { icon: <FaRegClock />, label: "Complaint Submitted", status: "Complaint Submitted" },
    { icon: <FaSearch />, label: "Under Review", status: "Under Review" },
    { icon: <FaCheckCircle />, label: "Resolved", status: "Resolved" }
  ];
  function getStepData(status) {
    return timeline.find(step => step.status === status);
  }
  return (
    <div className="mb-8">
      {STEPS.map((step, idx) => {
        const data = getStepData(step.status);
        return (
          <div className="flex items-start relative mb-6" key={step.status}>
            <div className="mt-1 z-10">
              <span className={`h-7 w-7 flex items-center justify-center rounded-full
                ${step.status === "Resolved"
                  ? "bg-green-100 text-green-600"
                  : step.status === "Under Review"
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-700"
                }`}>{step.icon}</span>
            </div>
            {/* Vertical timeline line */}
            {idx < STEPS.length - 1 &&
              <div className="absolute left-3 top-8 w-0.5 h-8 bg-gray-300 z-0"></div>
            }
            {/* Text and date */}
            <div className="ml-6">
              <div className="font-semibold">{step.label}</div>
              <div className="text-xs text-gray-500">{data ? data.date : ""}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ComplaintDetail({ complaint, onBack }) {
  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-6 mt-8">
      <button
        onClick={onBack}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
      >&larr; Back to My Complaints</button>
      <div className="mb-4"><span className="text-lg font-bold">Complaint Status</span></div>
      <div className="mb-4 p-6 bg-gray-100 rounded-lg shadow text-center">
        <div className="uppercase text-sm text-gray-500">Status</div>
        <div className="text-2xl font-bold">{complaint.status || "Complaint Submitted"}</div>
      </div>
      <div className="mb-4 font-medium text-blue-600 text-sm">
        Complaint ID: #{complaint.id || "Not Set"}
      </div>
      <ComplaintStepper timeline={complaint.timeline || []} />
      <h3 className="font-bold mb-1">Updates</h3>
      <div>
        {(complaint.timeline || []).slice().reverse().map((ev, i) => (
          <div className="mb-6" key={i}>
            <div className="font-semibold">{ev.comment || ev.status}</div>
            <div className="text-xs text-gray-500">{ev.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

class Complaintsbox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      complaintsList: [],
      selectedIdx: null // Track selected complaint index
    };
  }

  componentDidMount() {
    const crs = getSession("csrid");
    if (!crs) return;
    const complaintsKey = `complaints_${crs}`;
    const stored = window.sessionStorage.getItem(complaintsKey);
    if (stored) {
      this.setState({ complaintsList: JSON.parse(stored) });
    }
  }

  handleBack = () => {
    this.setState({ selectedIdx: null });
  };

  handleComplaintClick(idx) {
    this.setState({ selectedIdx: idx });
  }

  render() {
    const { complaintsList, selectedIdx } = this.state;
    if (selectedIdx !== null) {
      return (
        <ComplaintDetail
          complaint={complaintsList[selectedIdx]}
          onBack={this.handleBack}
        />
      );
    }
    return (
      <div className="min-h-screen flex justify-center items-center p-2 md:p-8 bg-gray-100">
        <div className="w-full max-w-[600px] md:max-w-[650px] lg:max-w-[700px] bg-white rounded-2xl shadow-lg flex flex-col p-4 md:p-8 min-h-[480px] max-h-[90vh]">
          <h2 className="text-center text-lg md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
            My Complaints
          </h2>
          <div className="flex-1 overflow-y-auto pr-2 md:pr-4 max-h-[calc(90vh-230px)]">
            {complaintsList.length === 0 ? (
              <div className="text-center text-gray-500 mt-8 md:mt-16 text-xs md:text-sm italic px-2">
                No complaints found.
              </div>
            ) : (
              complaintsList.map((complaint, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 rounded-lg p-2 md:p-4 mb-3 md:mb-5 border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all break-words cursor-pointer"
                  onClick={() => this.handleComplaintClick(idx)}
                >
                  <div className="mb-2 text-xs md:text-sm text-gray-800">
                    <strong className="font-semibold text-blue-500">Subject:</strong> {complaint.subject}
                  </div>
                  <div className="mb-2 text-xs md:text-sm text-gray-800">
                    <strong className="font-semibold text-blue-500">Status:</strong> {complaint.status || "Complaint Submitted"}
                  </div>
                  <div className="mb-2 text-xs md:text-sm text-gray-800">
                    <strong className="font-semibold text-blue-500">Submission Type:</strong> {complaint.submissionType}
                  </div>
                  <div className="mb-2 text-xs md:text-sm text-gray-800">
                    <strong className="font-semibold text-blue-500">Description:</strong> {complaint.description}
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="flex justify-around border-t border-gray-200 pt-3 md:pt-4 mt-4 md:mt-6 bg-white rounded-b-2xl flex-wrap gap-1 md:gap-2">
            <a href="/dashboard" className="flex flex-col items-center text-gray-800 text-xs md:text-sm font-semibold p-2 rounded-lg hover:text-blue-500 hover:bg-gray-100 transition-all flex-1 min-w-[60px] md:min-w-[70px] max-w-[90px] md:max-w-[100px]">
              <FaHome className="text-blue-500 text-lg md:text-xl mb-1" />
              <span className="text-xs md:text-[13px] text-center">Dashboard</span>
            </a>
            <a href="/complaints" className="flex flex-col items-center text-gray-800 text-xs md:text-sm font-semibold p-2 rounded-lg hover:text-blue-500 hover:bg-gray-100 transition-all flex-1 min-w-[60px] md:min-w-[70px] max-w-[90px] md:max-w-[100px]">
              <FaPlusSquare className="text-blue-500 text-lg md:text-xl mb-1" />
              <span className="text-xs md:text-[13px] text-center">Submit</span>
            </a>
            <a href="/mycomplaints" className="flex flex-col items-center text-blue-500 text-xs md:text-sm font-bold p-2 rounded-lg bg-gray-100 flex-1 min-w-[60px] md:min-w-[70px] max-w-[90px] md:max-w-[100px]">
              <FaRegFileAlt className="text-blue-500 text-lg md:text-xl mb-1" />
              <span className="text-xs md:text-[13px] text-center">My Complaints</span>
            </a>
            <a href="/profile" className="flex flex-col items-center text-gray-800 text-xs md:text-sm font-semibold p-2 rounded-lg hover:text-blue-500 hover:bg-gray-100 transition-all flex-1 min-w-[60px] md:min-w-[70px] max-w-[90px] md:max-w-[100px]">
              <FaUser className="text-pink-500 text-lg md:text-xl mb-1" />
              <span className="text-xs md:text-[13px] text-center">Profile</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default Complaintsbox;
