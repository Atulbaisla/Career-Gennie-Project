import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ExplainLivePreview.css';

export default function ExplainLivePreview({ authtoken }) {
    const navigate = useNavigate();
    return (
        <div className="cg-live-prev-section">
            <img
                src="images/background-gradient.svg"
                alt=""
                className="background-gradient-7"
                draggable="false"
            />
            <div className="cg-row">
                <div className="cg-column cg-column-1">
                    <h2>Effortless Updates: <span className="cg-gradient-text">Fill In and Reinvent Your Resume</span></h2>
                    <p>Easily create your resume by simply filling out a quick and simple form.</p>
                    <ul className="our-features">
                        <li>
                            <i className="fa-regular fa-check"></i>
                            <span>Select the section you want to update</span>
                        </li>
                        <li>
                            <i className="fa-regular fa-check"></i>
                            <span>Add or delete data as you needed</span>
                        </li>
                        <li>
                            <i className="fa-regular fa-check"></i>
                            <span>Update your details like a simple form</span>
                        </li>
                        <li>
                            <i className="fa-regular fa-check"></i>
                            <span>Save your data upon <span onClick={() => !authtoken && navigate("/sign-up")} style={{ cursor: 'pointer', fontWeight: 700 }} className="cg-gradient-text">Signing Up</span></span>
                        </li>
                    </ul>
                    <Link to="/templates">Build Your Resume</Link>
                </div>
                <div className="cg-column cg-column-2">
                    <div className="cg-vid-wrapper">
                        <video autoPlay muted loop>
                            <source src="./videos/data-intro.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </div>
        </div>
    )
}
