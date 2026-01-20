import React, { useContext, useState, useRef, useEffect } from "react";
import "./ResumeDashboard.css";
import GlobalContext from "../context/GlobalContext";
import { TemplateData } from "../templates/TemplateData";
import ResumePreviewPopup from "../popup/ResumePreviewPopup";

export default function ResumeDashboard({ highlightSectionClassName }) {
  const { currentTemplateData, setAtsScoreGemini, authtoken } = useContext(GlobalContext);
  const [isResumePreview, setIsResumePreview] = useState(false);
  const templateRef = useRef();


  const getInnerContent = () => {
    if (templateRef.current) {
      const html = templateRef.current.innerHTML;
      const text = templateRef.current.innerText;

      setAtsScoreGemini([html, text]);

    }
  };

  useEffect(() => {
    getInnerContent();
  }, [currentTemplateData]);


  const handleResumePreview = () => {
    setIsResumePreview(true);
  };

  return (
    <>
      <div className={`prev-wrapper ${highlightSectionClassName}`}>
        <div className="resume-prev-section">
          <div className="resumeCV" ref={templateRef}>
            {TemplateData.map((element) => {
              if (element.id === currentTemplateData.id) {
                return <element.element key={element.id} resumeData={currentTemplateData} />;
              }
              return null;
            })}
          </div>

          {/* Preview Button */}
          {!isResumePreview && (
            <div className="resumecv-eye" onClick={handleResumePreview}>
              <i className="fa-regular fa-eye"></i>
            </div>
          )}
        </div>
      </div>

      {isResumePreview && (
        <ResumePreviewPopup
          element={TemplateData.map((element) => {
            if (element.id === currentTemplateData.id) {
              return <element.element key={element.id} resumeData={currentTemplateData} />;
            }
            return null;
          })}
          cancel={() => setIsResumePreview(false)}
        />
      )}

    </>
  );
}
