import React from 'react';
import { Link } from 'react-router-dom';
import './QrcodeSection.css';

const QrcodeSection = () => {
    return (
        <div className="cg-qr-section">
            <img
                src="images/background-gradient.svg"
                alt=""
                className="background-gradient-5"
                draggable="false"
            />

            <img
                src="images/background-gradient.svg"
                alt=""
                className="background-gradient-6"
                draggable="false"
            />
            <div className="cg-row cg-row-1">
                <div className="cg-column cg-column-1">
                    <h2>Embedding <h2 className="cg-gradient-text">QR Codes in Resumes</h2></h2>
                    <p>Access your resume anytime, anywhere by <br />scanning the smart QR code.</p>
                    <Link to="#">Build Your Resume</Link>
                </div>
                <div className="cg-column cg-column-2">
                    <div className="cg-vid-wrapper">
                        <video autoPlay muted loop>
                            <source src="./videos/qr-code-section.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </div>
            <div className='cg-row cg-row-2'>
                <div className='qr-feature'>
                    <i className="fa-duotone fa-solid fa-qrcode"></i>
                    <p>Impress your interviewer by including a QR code linking to your resume.</p>
                </div>
                <div className='qr-feature'>
                    <i className="fa-duotone fa-solid fa-clock-rotate-left"></i>
                    <p>The automation process saves time and reduces costs effectively.</p>
                </div>
                <div className='qr-feature'>
                    <i className="fa-duotone fa-solid fa-arrow-up-from-bracket"></i>
                    <p>Share a link to your resume that can be accessed easily with a single click.</p>
                </div>
            </div>
        </div>

    )
}

export default QrcodeSection
