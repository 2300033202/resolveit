// AdminDashboard.jsx
import React, { Component } from "react";

class AdminDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      allComplaints: [],
      selectedIdx: null
    };
  }
  componentDidMount() {
    const stored = window.sessionStorage.getItem("complaints_all");
    if (stored) {
      this.setState({ allComplaints: JSON.parse(stored) });
    }
  }

  handleSelectComplaint = (idx) => {
    this.setState({ selectedIdx: idx });
  }

  handleBack = () => {
    this.setState({ selectedIdx: null });
  }

  // Simulate status update
  handleChangeStatus = (status, idx) => {
    const allComplaints = [...this.state.allComplaints];
    const complaint = allComplaints[idx];
    const now = new Date().toLocaleString();
    complaint.status = status;
    if (!complaint.timeline) complaint.timeline = [];
    complaint.timeline.push({
      status,
      date: now,
      comment: `Admin moved complaint to ${status}`
    });
    window.sessionStorage.setItem("complaints_all", JSON.stringify(allComplaints));
    this.setState({ allComplaints });
  }

  render() {
    const { allComplaints, selectedIdx } = this.state;

    if (selectedIdx !== null) {
      const complaint = allComplaints[selectedIdx];
      return (
        <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-6 mt-8">
            <button
              onClick={this.handleBack}
              className="mb-4 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
            >&larr; Back to All Complaints</button>
            <h2 className="text-xl font-bold mb-3">Admin: Complaint Tracker</h2>
            <div className="mb-4 p-6 bg-gray-100 rounded-lg shadow text-center">
              <div className="uppercase text-sm text-gray-500">Status</div>
              <div className="text-2xl font-bold">{complaint.status || "Complaint Submitted"}</div>
              <select className="mt-3 border" value={complaint.status} onChange={(e) => this.handleChangeStatus(e.target.value, selectedIdx)}>
                <option value="Complaint Submitted">Complaint Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className="mb-4"><b>Complaint:</b> {complaint.subject}</div>
            {/* Timeline */}
            <div className="mb-6">
              <h3 className="font-bold">Timeline</h3>
              {(complaint.timeline || []).map((e, i) => (
                <div key={i} className="border-l-4 pl-2 my-2">
                  <div>{e.status} - {e.comment}</div>
                  <div className="text-xs text-gray-500">{e.date}</div>
                </div>
              ))}
            </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex flex-col items-center bg-gray-100 py-6">
        <h2 className="text-2xl font-bold my-4">Admin: All Complaints</h2>
        <table className="w-full max-w-2xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-blue-100">
              <th className="p-2">ID</th>
              <th className="p-2">Subject</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {allComplaints.map((c, idx) => (
              <tr key={idx} className="hover:bg-blue-50">
                <td className="text-center">{c.id || idx + 1}</td>
                <td>{c.subject}</td>
                <td>{c.status}</td>
                <td>
                  <button onClick={() => this.handleSelectComplaint(idx)} className="bg-blue-500 text-white px-3 py-1 rounded-lg">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default AdminDashboard;
