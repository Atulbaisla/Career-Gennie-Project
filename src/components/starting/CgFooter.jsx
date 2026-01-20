import React, { useEffect, useState } from "react";
import "./CgFooter.css";
import { Link, useLocation } from "react-router-dom";

function CgFooter() {
  const [showFooter, setShowFooter] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Hide the footer on dashboard
    if (
      location.pathname.startsWith("/edit-resume") ||
      location.pathname.startsWith("/cg-admin")
    )
      setShowFooter(false);
    else setShowFooter(true);
  }, [location.pathname]);

  return (
    <div className="cg-footer-section" style={showFooter ? { display: "flex" } : { display: "none" }}>
      <div className="cg-row cg-row-1">
        <div className="cg-column cg-column-1">
          <img onClick={() => window.location.reload()} src="/branding/Career Gennie Logo.png" draggable="false" alt="" />
          <p>Career Gennie simplifies resume building with easy templates <br /> and tools for personalized CVs.</p>
        </div>
        <div className="cg-column cg-column-2">
          <h4>Links</h4>
          <Link to="/templates">Templates</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="cg-column cg-column-3">
          <h4>Legal</h4>
          <Link to="/privacy-policy/">Privacy Policy</Link>
          <Link to="/terms-and-conditions/">Terms & Conditions</Link>
        </div>
        <div className="cg-column cg-column-4">
          <h4>Contact</h4>
          <Link to="mailto:support@careergennie.com">support@careergennie.com</Link>
        </div>
      </div>

      <div className="cg-row cg-row-2">
        <div className="cg-column cg-column-1">
          <p>© 2025 Career Gennie. Developed by <span onClick={() => window.open("https://upbstechnology.com", "_blank")} style={{color: '#de4e26', fontWeight: 700, cursor: 'pointer'}}>UPBS Technology.</span></p>
        </div>
        <div className="cg-column cg-column-2">
          <p>Follow us</p>
          <i onClick={() => window.open("https://www.facebook.com/people/Career-Gennie/61566339015908/", "_blank")} className="fa-brands fa-facebook-f"></i>
          <i onClick={() => window.open("https://www.instagram.com/careergennie/", "_blank")} className="fa-brands fa-instagram" style={{ background: 'linear-gradient(to right,#833ab4,#fd1d1d,#fcb045)' }}></i>
          <i onClick={() => window.open("https://www.linkedin.com/company/career-gennie", "_blank")} className="fa-brands fa-linkedin-in" style={{ backgroundColor: '#0077B5' }}></i>
        </div>
      </div>
    </div>
  );
}

export default CgFooter;