import React, { useContext, useState, useEffect } from 'react'
import { TemplateData } from '../templates/TemplateData'
import './ChooseTemplate.css';
import GlobalContext from '../context/GlobalContext';
import { Tilt } from 'react-tilt';
import { Link } from 'react-router-dom';
import ResumePreviewPopup from '../popup/ResumePreviewPopup';


export default function ChooseTemplate({ home }) {

  const [templateMenu, setTemplateMenu] = useState("all");
  const [isPrevTemplate, setIsPrevTemplate] = useState(false);
  const { authtoken, backServer, HideOverflowOnPop } = useContext(GlobalContext);
  const [tempArrSize, setTempArrSize] = useState(6);
  const [imgLoad, setImgLoad] = useState(true);

  //TILT CONTROLS
  const defaultOptions = {
    reverse: false,  // reverse the tilt direction
    max: 10,     // max tilt rotation (degrees)
    perspective: 1000,   // Transform perspective, the lower the more extreme the tilt gets.
    scale: 1.02,    // 2 = 200%, 1.5 = 150%, etc..
    speed: 1000,   // Speed of the enter/exit transition
    transition: true,   // Set a transition on enter/exit.
    axis: null,   // What axis should be disabled. Can be X or Y.
    reset: true,    // If the tilt effect has to be reset on exit.
    easing: "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
  }

  const EditTemplate = async (element) => {
    try {
      if (!authtoken) {
        localStorage.setItem('currentTemplate', JSON.stringify(element))
        window.location.href = "/edit-resume";
        return;
      }

      const tempResponse = await fetch(`${backServer}/dashboard/add-template`, {
        method: 'PUT',
        body: JSON.stringify(element),
        headers: {
          'Content-Type': 'application/json',
          'auth-token': authtoken
        }
      });
      const tempData = await tempResponse.json();

      localStorage.setItem('currentTemplate', JSON.stringify(tempData.currentTemplate))
      window.location.href = "/edit-resume";
    } catch (error) {
      console.log("Server error: ", error);
    }

  };

  //MEDIA QUERY
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 450px)');

    const handleMediaQueryChange = (event) => {
      if (event.matches) {
        setTempArrSize(2);
      } else {
        setTempArrSize(6);
      }
    };
    handleMediaQueryChange(mediaQuery);
    mediaQuery.addEventListener('change', handleMediaQueryChange);

    // Cleanup event listener on component unmount
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
    };
  }, []);

  return (
    <>

      {/* POPUPS */}
      {
        isPrevTemplate ? <ResumePreviewPopup element={isPrevTemplate[0]} cancel={() => { setIsPrevTemplate(false); HideOverflowOnPop(false) }} useTemp={true} funcUseTemp={() => EditTemplate(isPrevTemplate[1])} /> : <></>
      }

      <div className="cg-template-section" id="chooseTemplateSection">
        <img
          src="images/background-gradient.svg"
          alt=""
          className="background-gradient-3"
          draggable="false"
        />
        <div className="cg-row cg-row-1">
          {home ? (
            <h2>Select <span className="cg-gradient-text">Template</span></h2>
          ) : (
            <h1>These are the templates we <br /><span className="cg-gradient-text">recommend for your first CV</span></h1>
          )}
        </div>

        <ul className="cg-row cg-row-2">
          <li onClick={() => setTemplateMenu("all")} className={templateMenu === "all" ? "active-tab" : ""}>All Templates</li>
          <li onClick={() => setTemplateMenu("modern")} className={templateMenu === "modern" ? "active-tab" : ""}>Modern</li>
          <li onClick={() => setTemplateMenu("minimal")} className={templateMenu === "minimal" ? "active-tab" : ""}>Minimal</li>
          <li onClick={() => setTemplateMenu("creative")} className={templateMenu === "creative" ? "active-tab" : ""}>Creative</li>
          <li onClick={() => setTemplateMenu("ats-friendly")} className={templateMenu === "ats-friendly" ? "active-tab" : ""}>ATS Friendly</li>
        </ul>
        <div className="cg-row cg-row-3">
          {TemplateData.slice(0, home && templateMenu === "all" ? tempArrSize : 1000).map((element) => {
            return element.category === templateMenu || "all" === templateMenu ? <div key={element.id} className="template-box">
              <div className="resume-preve" onClick={() => { setIsPrevTemplate([<element.element resumeData={element} />, element]); HideOverflowOnPop(true) }}>
                {
                  imgLoad &&
                  <div className="cg-temp-loading">
                    <img src='/branding/Career Gennie Favicon.svg' alt='Career Gennie Logo' />
                  </div>
                }
                <Tilt options={defaultOptions}>
                  <img src={element.templateImage} style={{ display: imgLoad ? 'none' : 'block' }} onLoad={() => setImgLoad(false)} alt="" />
                </Tilt>
              </div>
              <button onClick={() => { setIsPrevTemplate([<element.element resumeData={element} />, element]); HideOverflowOnPop(true) }}><span>Preview</span></button>
              <button onClick={() => EditTemplate(element)}>Use Template</button>

            </div> : <></>;
          })}

          {
            home ?
              <Link className="view-all-btn" to="/templates">
                <span>View all</span>
                <i className="fa-solid fa-chevron-right"></i>
              </Link> : <></>
          }
        </div>
      </div>
    </>
  )
}
