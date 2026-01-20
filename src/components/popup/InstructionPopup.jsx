import React, { useEffect, useRef } from "react";
import Slider from "react-slick";
import { Link, useNavigate } from "react-router-dom";
import "./InstructionPopup.css";

export default function InstructionPopup({ cancel }) {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    vertical: false,
    verticalSwiping: false,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  const instructionPopupRef = useRef();
  const ClosePopup = (e) => {
    if (instructionPopupRef.current.contains(e.target)) {
      return;
    }
    cancel();
  };

  useEffect(() => {
    document.addEventListener("click", ClosePopup, true);
    return () => {
      document.removeEventListener("click", ClosePopup, true);
    };
  }, []);
  const navigate = useNavigate();
  return (
    <>
      <div className="cg-instruction-popup">
        <div className="for-custom-padding" ref={instructionPopupRef}>
          <i className="fa-solid fa-xmark cancel-btn" onClick={cancel}></i>
          <h2 style={{ marginBottom: '0px' }}>
            Easy To Make Resume In{" "}
            <span>
              Just 3 Steps.
            </span>
          </h2>
          <div className="cg-row" ref={instructionPopupRef}>
            <div className="cg-column">
              <span className="popup-lord-icon">
                <lord-icon
                  src="https://cdn.lordicon.com/yqiuuheo.json"
                  trigger="loop"
                  delay="800"
                  stroke="light"
                  colors="primary:#5A4ABD"
                  style={{ width: 150, height: 150 }}
                ></lord-icon>
              </span>

              <h4>Choose Template</h4>
              <p style={{ marginBottom: '0px' }}>
                Choose your profile and get a template tailored to your needs.
              </p>
            </div>
            <div className="cg-column">
              <span className="popup-lord-icon">
                <lord-icon
                  src="https://cdn.lordicon.com/vhyuhmbl.json"
                  trigger="loop"
                  delay="800"
                  speed="8000"
                  stroke="light"
                  colors="primary:#EBE6EF,secondary:#8d90ec,tertiary:#5A4ABD"
                  style={{ width: 150, height: 150 }}
                ></lord-icon>
              </span>
              <h4>Update Details</h4>
              <p style={{ marginBottom: '0px' }}>Update details by simply filling out forms.</p>
            </div>
            <div className="cg-column end-img">
              <span className="popup-lord-icon">
                <lord-icon
                  src="https://cdn.lordicon.com/yrtftktn.json"
                  trigger="loop"
                  delay="800"
                  speed="8000"
                  stroke="light"
                  colors="primary:#EBE6EF,secondary:#5A4ABD"
                  style={{ width: 150, height: 150 }}
                ></lord-icon>
              </span>
              <img src="https://lordicon.com/16c6c295-a770-4446-a8a3-fd1b2e5d8918" alt="" />
              <h4>Download Resume</h4>
              <p style={{ marginBottom: '0px' }} >Download your custom-designed resume with just one click.</p>
            </div>
          </div>

          {/* SLIDER */}
          <div className="slider-mobile">
            <Slider{...settings}>
              <div className='cg-column'>
                <span className='popup-lord-icon'>
                  <lord-icon
                    src="https://cdn.lordicon.com/yqiuuheo.json"
                    trigger="loop"
                    delay="800"
                    stroke="light"
                    colors="primary:#5A4ABD"
                    style={{ width: 150, height: 150 }}
                  ></lord-icon>
                </span>
                <h4>Choose Template</h4>
              </div>
              <div className='cg-column'>
                <span className='popup-lord-icon'>
                  <lord-icon
                    src="https://cdn.lordicon.com/vhyuhmbl.json"
                    trigger="loop"
                    delay="800"
                    speed="8000"
                    stroke="light"
                    colors="primary:#EBE6EF,secondary:#8d90ec,tertiary:#5A4ABD"
                    style={{ width: 150, height: 150 }}
                  ></lord-icon>
                </span>
                <h4>Update Details</h4>
              </div>
              <div className='cg-column'>
                <span className='popup-lord-icon'>
                  <lord-icon
                    src="https://cdn.lordicon.com/yrtftktn.json"
                    trigger="loop"
                    delay="800"
                    speed="8000"
                    stroke="light"
                    colors="primary:#EBE6EF,secondary:#5A4ABD"
                    style={{ width: 150, height: 150 }}
                  ></lord-icon> 
                </span>
                <h4>Download Resume</h4>
              </div>
            </Slider>
          </div>
          {/* ***** */}

          <Link to={"/templates"}>
            Let's Get Started{" "}
          </Link>
        </div>
      </div>
    </>
  );
}
