import React, { useContext, useRef, useState, useEffect } from 'react'
import { Link, useNavigate } from "react-router-dom";
import "./NavbarMenuPopup.css";
import GlobalContext from '../context/GlobalContext';
import UserSidebarPopup from './UserSidebarPopup';
const NavbarMenuPopup = ({ cancel, name, image }) => {
  const { authtoken } = useContext(GlobalContext);
  const [isSidebarPop, setIsSidebarPop] = useState(false);
  const navbarRef = useRef();
  const navigate = useNavigate();

  return (
    <>
      <div className="cg-nevbar-section">
        <div className='cancel-button-icon'>
          <img src="/branding/Career Gennie Logo.png" alt="Logo" className="website-logo" onClick={() => window.location.reload()} />
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
            className="cancel-btn" onClick={cancel}>
            <path d="M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            </path>
          </svg>
        </div>

        <div className="nevbar-menu" ref={navbarRef}>
          <ul className="nevbar-menu-items">
            <li onClick={() => { navigate("/templates"); cancel(); }}>
              <p>Resume Templates</p>
            </li>
            <li onClick={() => { navigate("/about"); cancel(); }}>
              <p>About</p>
            </li>
            <li onClick={() => { navigate("/blog"); cancel(); }}>
              <p>Blog</p>
            </li>
            <li onClick={() => { navigate("/contact"); cancel(); }}>
              <p>Contact</p>
            </li>
          </ul>
        </div>

        <div className='login-signin-section'>
          <button className="login-btn" onClick={() => { navigate("/login"); cancel(); }}>
            Login
          </button>
          <button className="signup-btn" onClick={() => { navigate("/sign-up"); cancel(); }}>
            Sign up
          </button>
        </div>
      </div>

      {isSidebarPop ? <UserSidebarPopup name={name} image={image} cancel={() => setIsSidebarPop(false)} /> : null}
    </>
  );
};


export default NavbarMenuPopup
