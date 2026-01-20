import React, { useContext, useState, useEffect } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import GlobalContext from "../context/GlobalContext";
import ChooseTemplate from "./ChooseTemplate";
import HowToDesign from "./HowToDesign";
import { DesignationBasedResumeGuidance } from "./DesignationBasedResumeGuidance.jsx";
import ExplainLivePreview from "./ExplainLivePreview.jsx";
import InstructionPopup from "../popup/InstructionPopup.jsx";
import { HomeCta } from "./HomeCta.jsx";
import QrcodeSection from "./QrcodeSection.jsx";
import ResumePreviewPopup from "../popup/ResumePreviewPopup";
import { Link } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [isPrevTemplate, setIsPrevTemplate] = useState(false);
  const [instructionPopup, setInstructionPopup] = useState(false);
  const { authtoken, backServer, HideOverflowOnPop } =
    useContext(GlobalContext);

  useEffect(() => {
    const checkAndShowPopup = async () => {
      const lastShownDate = localStorage.getItem("popupLastShownDate");      
      const today = new Date().toISOString().split("T")[0]; // Get the current date in YYYY-MM-DD format

      if (lastShownDate !== today) {
        setInstructionPopup(true);
        HideOverflowOnPop(true);
        localStorage.setItem("popupLastShownDate", today); // Update the date in localStorage
      }
    };

    const timer = setTimeout(checkAndShowPopup, 2000);
    return () => clearTimeout(timer);
  }, []);

  const EditTemplate = async (element) => {
    try {
      if (!authtoken) {
        localStorage.setItem("currentTemplate", JSON.stringify(element));
        window.location.href = "/edit-resume";
        return;
      }

      const tempResponse = await fetch(`${backServer}/dashboard/add-template`, {
        method: "PUT",
        body: JSON.stringify(element),
        headers: {
          "Content-Type": "application/json",
          "auth-token": authtoken,
        },
      });
      const tempData = await tempResponse.json();

      localStorage.setItem(
        "currentTemplate",
        JSON.stringify(tempData.currentTemplate)
      );
      window.location.href = "/edit-resume";
    } catch (error) {
      console.log("Server error: ", error);
    }
  };

  return (
    <>
      {/* POPUPS */}
      {isPrevTemplate ? (
        <ResumePreviewPopup
          element={isPrevTemplate[0]}
          cancel={() => {
            setIsPrevTemplate(false);
            HideOverflowOnPop(false);
          }}
          useTemp={true}
          funcUseTemp={() => EditTemplate(isPrevTemplate[1])}
        />
      ) : (
        <></>
      )}

      {instructionPopup ? (
        <InstructionPopup
          cancel={() => {
            setInstructionPopup(false);
            HideOverflowOnPop(false);
          }}
        />
      ) : (
        <></>
      )}

      {/* ********** BANNER ********** */}

      <div className="cg-home-banner">
        <img
          src="images/background-gradient.svg"
          alt=""
          className="background-gradient-1"
          draggable="false"
        />
        <img
          src="images/background-gradient.svg"
          alt=""
          className="background-gradient-2"
          draggable="false"
        />

        {/* **** */}

        <div className="cg-row">
          <div className="cg-column cg-column-1">
            <h1>Land Your Dream Job with the <span className="cg-gradient-text">Best Resume Builder</span> Online</h1>
            <p>Career Gennie provides professional, ATS-friendly resumes that showcase your skills and effortlessly pass Applicant Tracking Systems (ATS).</p>
            <Link to="/templates">Build Your Resume</Link>
            <h4>Selected resumes at</h4>
            <div className="companies">
            <img src="./images/facebook.png" alt="" />
            <img style={{left: '-10px'}} src="./images/apple.png" alt="" />
            <img style={{left: '-20px'}} src="./images/amazon.png" alt="" />
            <img style={{left: '-30px'}} src="./images/netflix.png" alt="" />
            <img style={{left: '-40px'}} src="./images/google.png" alt="" />
            </div>
          </div>
          <div className="cg-column cg-column-2">
            <img src="images/hired-img-a.png" alt="Image 1" className="slide" />
            <img src="images/hired-img-b.png" alt="Image 2" className="slide" />
            <img src="images/hired-img-c.png" alt="Image 3" className="slide" />
          </div>
        </div>
      </div>

      <ChooseTemplate home={true} />
      <HowToDesign />
      <DesignationBasedResumeGuidance
        editTemplate={(elem) => EditTemplate(elem)}
        setIsPrevTemplate={setIsPrevTemplate}
        HideOverflowOnPop={HideOverflowOnPop}
      />
      <QrcodeSection />
      <HomeCta />
      <ExplainLivePreview authtoken={authtoken} />
    </>
  );
}
