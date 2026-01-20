import React, { useState } from "react";
import "./DeleteAlertPopup.css";
import DeleteSuccessPopup from "./DeleteSuccessPopup";
const DeleteAlertPopup = ({ isOpen, onClose, onConfirm }) => {
  const [showPopup, setShowPopup] = useState(false);
  const handleDelete = () => {
    onConfirm();
    setShowPopup(false);
    setTimeout(() => {
      setShowPopup(true);
    }, 3000);
  };
  return (
    <>
      {isOpen && (
        <div className="delete-alert-popup">
          <div className="popup">
            <div className="popup-header">
              <i className="fa-light fa-circle-exclamation alert-icon"></i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                className="close-button"
                onClick={onClose}
              >
                <path
                  d="M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </div>
            <h2>Are You Sure?</h2>
            <p className="popup-message">
              Are you sure you want to delete this item? This action cannot be undone.
            </p>
            <div className="popup-actions">
              <button onClick={onClose} className="cancel-button">
                <i className="fa-light fa-xmark"></i><span style={{ fontStyle: "normal" }}>Cancel</span>
              </button>
              <button onClick={handleDelete} className="delete-button">
                <i className="fa-light fa-trash-xmark" style={{ color: "#FFFFFF" }} ></i>
                <span style={{ fontStyle: "normal", color: "#FFFFFF" }}>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {showPopup && <DeleteSuccessPopup />}
    </>
  );
};
export default DeleteAlertPopup;