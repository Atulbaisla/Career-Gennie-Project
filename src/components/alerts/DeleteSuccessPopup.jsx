import { useState, useEffect } from "react";
import "./DeleteSuccessPopup.css";

export default function DeleteSuccessPopup({ onClose }) {
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => {
        setShowPopup(false);
        if (onClose) onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showPopup, onClose]);

  return (
    <>
      {showPopup && (
        <div className="delete-alert-popup-container">
          <div className="delete-Success-Popup top-popup">
          <i class="fa-regular fa-check" color="white"></i>

           <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              className="close-button"
              onClick={() => setShowPopup(false)}
            >
              <path
                d="M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            
            <div className="text-content">
              <h4>Congratulations!</h4>
              <p>The post has been deleted successfully.</p>
            </div>
            
          </div>
        </div>
      )}
    </>
  );
}