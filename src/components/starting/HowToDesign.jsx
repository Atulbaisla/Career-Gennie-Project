import React from 'react';
import './HowToDesign.css';
import { Link } from 'react-router-dom';

export default function HowToDesign() {
    return (
        <div className="cg-htd-section">
            <div className="cg-row">
                <div className="cg-column cg-column-1">
                    <h2>Customize Your Resume: <h2 style={{ fontWeight: '600' }}>Stand Out and Get Hired</h2></h2>
                    <p>Easily personalize your resume to match your style <br /> and make a lasting impression.</p>
                    <ul className="our-features">
                        <li>
                            <span className="check"><i className="fa-solid fa-check"></i></span>
                            <span>Customize the theme color</span>
                        </li>
                        <li>
                            <span className="check"><i className="fa-solid fa-check"></i></span>
                            <span>Change font style</span>
                        </li>
                        <li>
                            <span className="check"><i className="fa-solid fa-check"></i></span>
                            <span>Change font size</span>
                        </li>
                    </ul>
                    <Link to="#">Build Your Resume</Link>
                </div>
                <div className="cg-column cg-column-2">
                    <div className="cg-vid-wrapper">
                        <video autoPlay muted loop>
                            <source src="./videos/htd-section-video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </div>
        </div>
    )
}
