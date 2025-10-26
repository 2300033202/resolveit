import React, { Component, createRef } from 'react';
import { callApi, getSession, setSession } from './api';
import {
  FaRegImage, FaRegFileVideo, FaRegTrashAlt,
  FaHome, FaPlusSquare, FaRegFileAlt, FaUser, FaRegFilePdf
} from 'react-icons/fa';

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const allowedTypes = [
  'image/jpeg', 'image/png',
  'application/pdf',
  'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/rtf', 'application/vnd.oasis.opendocument.text',
  'video/mp4', 'video/x-msvideo', 'video/quicktime', 'video/x-matroska', 'video/x-ms-wmv'
];

class Complaints extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      submissionType: 'Public',
      subject: '',
      description: '',
      uploadedFilesInfo: [],
      fileError: ''
    };
    this.fileInputRef = createRef();
  }

  componentDidMount() {
    const crs = getSession("csrid");
    if (!crs) {
      this.logout();
      return;
    }
    const data = JSON.stringify({ csrid: crs });
    callApi("POST", "http://localhost:8419/users/getfullname", data, (response) => {
      this.setState({ username: response });
    });
  }

  logout = () => {
    setSession("csrid", "", -1);
    window.location.replace("/");
  };

  goToComplaints = () => {
    window.location.replace("/mycomplaints");
  };

  setSubmissionType = (type) => {
    this.setState({ submissionType: type });
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  onFileSelected = (e) => {
    const files = Array.from(e.target.files);
    const currFilesInfo = [...this.state.uploadedFilesInfo];
    const MAX_FILES = 2; // maximum allowed
    let filesProcessed = 0, errorMsg = "";
    if ((currFilesInfo.length + files.length) > MAX_FILES) {
      this.setState({ fileError: `You can upload a maximum of ${MAX_FILES} files.` });
      e.target.value = "";
      return;
    }
    files.forEach((file) => {
      if (!allowedTypes.includes(file.type)) {
        errorMsg = `Unsupported file type: ${file.name}`;
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        errorMsg = `File too large (max 50MB): ${file.name}`;
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        currFilesInfo.push({
          name: file.name,
          type: file.type,
          base64: reader.result,
        });
        filesProcessed++;
        if (filesProcessed === files.length && !errorMsg) {
          this.setState({ uploadedFilesInfo: currFilesInfo, fileError: "" });
        }
      };
      reader.readAsDataURL(file);
    });
    if (errorMsg) {
      this.setState({ fileError: errorMsg });
      e.target.value = "";
    }
  };

  handleDeleteMedia = (index) => {
    const files = [...this.state.uploadedFilesInfo];
    files.splice(index, 1);
    this.setState({ uploadedFilesInfo: files });
  };

  submitComplaint = () => {
    const crs = getSession("csrid");
    if (!crs) return;
    const complaintsKey = `complaints_${crs}`;
    const newComplaint = {
      id: Date.now(), // unique ID for admin reference
      submissionType: this.state.submissionType,
      subject: this.state.subject,
      description: this.state.description,
      attachments: this.state.uploadedFilesInfo,
      status: "Complaint Submitted",
      timeline: [{
        status: "Complaint Submitted",
        date: new Date().toLocaleString(),
        comment: "Complaint submitted by user."
      }]
    };
    // 1. User's personal complaints list
    let complaints = [];
    const stored = window.sessionStorage.getItem(complaintsKey);
    if (stored) {
      complaints = JSON.parse(stored);
    }
    complaints.push(newComplaint);
    window.sessionStorage.setItem(complaintsKey, JSON.stringify(complaints));
    // 2. Global admin complaints list
    let allComplaints = [];
    const acStored = window.sessionStorage.getItem("complaints_all");
    if (acStored) {
      allComplaints = JSON.parse(acStored);
    }
    allComplaints.push(newComplaint);
    window.sessionStorage.setItem("complaints_all", JSON.stringify(allComplaints));

    alert('Complaint submitted!');
    this.setState({
      submissionType: 'Public',
      subject: '',
      description: '',
      uploadedFilesInfo: [],
      fileError: ''
    });
  };

  getFileIcon(fileType) {
    if (fileType.startsWith('image/')) return <FaRegImage size={25} />;
    if (fileType.startsWith('video/')) return <FaRegFileVideo size={25} />;
    if (fileType === "application/pdf") return <FaRegFilePdf size={25} />;
    if (
      fileType === "application/msword"
      || fileType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      || fileType === "application/rtf"
      || fileType === "application/vnd.oasis.opendocument.text"
    ) return <FaRegFileAlt size={25} />;
    return <FaRegFileAlt size={25} />;
  }

  render() {
    const { username, submissionType, subject, description, uploadedFilesInfo, fileError } = this.state;
    return (
      <div className="max-w-full md:max-w-[650px] lg:max-w-[700px] mx-auto bg-white my-4 md:my-10 rounded-2xl shadow-md p-4 md:p-8 font-inter relative">
        <div className="flex justify-end gap-2 md:gap-3 absolute right-4 md:right-6 top-4">
          <button className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white text-xs md:text-sm font-semibold py-1 px-3 md:py-1 md:px-4 rounded-full shadow-sm hover:bg-gradient-to-r hover:from-pink-500 hover:via-yellow-400 hover:to-purple-600 transition-colors" onClick={this.logout}>
            Logout
          </button>
        </div>
        <div className="mt-10 mb-3 md:mt-11 md:mb-4 text-center">
          <h2 className="text-lg md:text-xl font-extrabold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-1 md:mb-2">Submit Complaint</h2>
          <p className="text-xs md:text-sm font-semibold text-pink-500">Welcome, {username}!</p>
        </div>
        <div className="mt-1 md:mt-2">
          <div className="text-xs md:text-sm font-bold text-purple-700 mt-2 md:mt-3 mb-1 md:mb-2">Submission Type</div>
          <div className="flex gap-1 md:gap-2 mb-2 md:mb-3">
            <button
              className={`py-1 px-3 md:py-1 md:px-4 border-2 border-pink-500 rounded-2xl text-xs md:text-sm font-semibold text-pink-500 bg-gray-100 transition-colors ${submissionType === 'Public' ? 'bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white border-purple-700' : ''}`}
              onClick={() => this.setSubmissionType('Public')}
            >
              Public
            </button>
            <button
              className={`py-1 px-3 md:py-1 md:px-4 border-2 border-pink-500 rounded-2xl text-xs md:text-sm font-semibold text-pink-500 bg-gray-100 transition-colors ${submissionType === 'Anonymous' ? 'bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white border-purple-700' : ''}`}
              onClick={() => this.setSubmissionType('Anonymous')}
            >
              Anonymous
            </button>
          </div>
          <div className="text-xs md:text-sm font-bold text-purple-700 mt-2 md:mt-3 mb-1 md:mb-2">Subject</div>
          <input
            name="subject"
            placeholder="Subject"
            className="w-full border-2 border-pink-500 rounded-md bg-gray-50 p-2 text-xs md:text-sm mb-0 mt-1"
            value={subject}
            onChange={this.handleChange}
          />
          <div className="text-xs md:text-sm font-bold text-purple-700 mt-2 md:mt-3 mb-1 md:mb-2">Description</div>
          <textarea
            name="description"
            placeholder="Description"
            className="w-full border-2 border-pink-500 rounded-md bg-gray-50 p-2 text-xs md:text-sm min-h-[62px] md:min-h-[80px] mb-0 mt-1 resize-none"
            value={description}
            onChange={this.handleChange}
          />
          <div className="text-xs md:text-sm font-bold text-purple-700 mt-2 md:mt-3 mb-1 md:mb-2">Attachments (Optional)</div>
          <div className="border-2 border-dashed border-purple-700 rounded-xl bg-gray-50 p-2 md:p-3 min-h-[80px] md:min-h-[100px] mt-2 mb-2 md:mb-3">
            <div className="text-center">
              <span className="block text-xs md:text-sm font-bold text-pink-500 mb-1">Add Media</span>
              <span className="block text-xs text-purple-700 mb-2">Attach images, videos, or documents. Max 50MB.</span>
              {fileError && (
                <div style={{ color: "#d22e00", marginBottom: 6, fontWeight: 600 }} className="text-xs md:text-sm">{fileError}</div>
              )}
              <input
                type="file"
                ref={this.fileInputRef}
                multiple
                style={{ display: "none" }}
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.rtf,.odt,.mp4,.avi,.mov,.mkv,.wmv"
                onChange={this.onFileSelected}
              />
              <button className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white py-1 px-4 md:py-2 md:px-6 rounded-2xl text-xs md:text-sm font-bold shadow-sm mt-2 mb-1 hover:bg-gradient-to-r hover:from-pink-500 hover:via-yellow-400 hover:to-purple-600 transition-colors" onClick={() => this.fileInputRef.current.click()}>
                Upload
              </button>
            </div>
            {uploadedFilesInfo.length > 0 && (
              <div className="flex gap-2 md:gap-3 flex-wrap mt-2 md:mt-3 justify-start">
                {uploadedFilesInfo.map((file, idx) => (
                  <div className="relative w-[70px] md:w-[90px] flex flex-col items-center mb-2" key={idx}>
                    <span className="text-purple-700 mb-1">{this.getFileIcon(file.type)}</span>
                    {file.type.startsWith('image/') ? (
                      <img src={file.base64} alt={file.name} className="w-10 md:w-12 h-10 md:h-12 rounded-lg object-cover bg-white border-2 border-pink-500 mb-1" />
                    ) : file.type.startsWith('video/') ? (
                      <video src={file.base64} className="w-10 md:w-12 h-10 md:h-12 rounded-lg border-2 border-pink-500 mb-1" controls />
                    ) : (
                      <span className="text-xs md:text-sm font-bold text-pink-400 mb-1 max-w-[65px] md:max-w-[85px] text-center break-words">{file.name}</span>
                    )}
                    <span className="text-[10px] md:text-xs text-purple-700 text-center max-w-[65px] md:max-w-[85px] break-words mb-1">{file.name}</span>
                    <button
                      className="absolute -top-2 -right-2 bg-yellow-400 text-pink-500 w-5 md:w-6 h-5 md:h-6 rounded-full flex items-center justify-center text-xs md:text-base font-bold shadow-sm hover:bg-pink-500 hover:text-white transition-colors"
                      title="Remove"
                      onClick={() => this.handleDeleteMedia(idx)}
                    >
                      <FaRegTrashAlt />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="w-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-3xl py-2 md:py-3 text-xs md:text-base font-bold mt-5 md:mt-7 shadow-sm hover:bg-gradient-to-r hover:from-pink-500 hover:via-yellow-400 hover:to-purple-600 transition-colors" onClick={this.submitComplaint}>
            Submit Complaint
          </button>
        </div>
        <nav className="mt-4 md:mt-8 -mx-4 md:-mx-6 border-t-2 border-pink-500 bg-white rounded-b-2xl">
          <div className="flex justify-around items-center h-[42px] md:h-[62px]">
            <a href="/dashboard" className="flex flex-col items-center flex-1 pt-1 pb-2 md:pt-2 md:pb-3 text-purple-700 text-xs md:text-sm font-semibold hover:text-pink-500 hover:font-bold transition-colors">
              <span className="text-pink-500 text-[18px] md:text-xl mb-1"><FaHome /></span>
              <span className="text-[11px] md:text-xs">Dashboard</span>
            </a>
            <a href="/submit-complaint" className="flex flex-col items-center flex-1 pt-1 pb-2 md:pt-2 md:pb-3 text-pink-500 text-xs md:text-sm font-bold">
              <span className="text-pink-500 text-[18px] md:text-xl mb-1"><FaPlusSquare /></span>
              <span className="text-[11px] md:text-xs">Submit Complaint</span>
            </a>
            <a href="/mycomplaints" className="flex flex-col items-center flex-1 pt-1 pb-2 md:pt-2 md:pb-3 text-purple-700 text-xs md:text-sm font-semibold hover:text-pink-500 hover:font-bold transition-colors">
              <span className="text-pink-500 text-[18px] md:text-xl mb-1"><FaRegFileAlt /></span>
              <span className="text-[11px] md:text-xs">My Complaints</span>
            </a>
            <a href="/profile" className="flex flex-col items-center flex-1 pt-1 pb-2 md:pt-2 md:pb-3 text-purple-700 text-xs md:text-sm font-semibold hover:text-pink-500 hover:font-bold transition-colors">
              <span className="text-pink-500 text-[18px] md:text-xl mb-1"><FaUser /></span>
              <span className="text-[11px] md:text-xs">Profile</span>
            </a>
          </div>
        </nav>
      </div>
    );
  }
}

export default Complaints;
