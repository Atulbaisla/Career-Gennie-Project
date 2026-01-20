import React, { useContext } from "react";
import "./FThemeTemplate.css";
import { QRCodeCanvas } from "qrcode.react";
import GlobalContext from "../../context/GlobalContext";

export const FThemeTemplate = ({ resumeData }) => {
  const { AllSections, isQRCode, themeColor, qrPosition } = resumeData;
  const { vertical, horizontal, X, Y } = qrPosition;
  const { liveTemplateURL } = useContext(GlobalContext);

  const headingStyleCSS = {
    fontFamily: resumeData.headingTextFont,
    color: resumeData.headingTextColor
  }
  const { backgroundPattern } = resumeData.resumeStyle;

  const paraStyleCSS = {
    fontFamily: resumeData.bodyTextFont,
    color: resumeData.bodyTextColor,
    fontSize: `${resumeData.bodyTextSize}px`,
    lineHeight: `${resumeData.bodyTextSize + 8}px`

  }
  const boldParaStyleCss = {
    ...paraStyleCSS, fontSize: `${resumeData.bodyTextSize + 2}px`, fontWeight: '600'
  }

  const combineHeadingStyle = { ...headingStyleCSS, fontSize: `${resumeData.headingTextSize}px` }

  return (
    <div className="FThemeTemplate-Template" style={{ backgroundImage: `url("/background-pattern/${backgroundPattern}")` }}>
      {
        isQRCode ? <div className="resume-qr-code" style={{ [vertical]: `${Y}px`, [horizontal]: `${X}px` }}>
          <QRCodeCanvas value={liveTemplateURL} size={"50"} />
        </div> : <></>
      }
      <div className="FThemeTemplate-for-bottom-border-only">
        {/* Section-A */}
        <div className="FThemeTemplate-Section-A">
          <div className="FThemeTemplate-sub-section-A personal-edit">
            <h1 style={headingStyleCSS}>{resumeData.userName}</h1>
            <h4 style={headingStyleCSS}>{resumeData.userJobRole}</h4>
          </div>

          {/* CONTACT */}
          {resumeData.AllSections[1].isSection &&
            <div className="FThemeTemplate-sec-acc-FT contact-edit">
              <ul>
                {AllSections[1].list.map(element => {
                  const { listId, iconName, contactName, additionalLink } = element;
                  const handleItemClick = (e) => {
                    if (!additionalLink) {
                      e.preventDefault();
                    }
                  };
                  return (
                    <li
                      key={listId}
                      style={{ cursor: 'pointer' }}
                      onClick={handleItemClick}
                    >
                      {additionalLink ? (
                        <a
                          href={additionalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}
                        >
                          <p style={{ ...paraStyleCSS, marginRight: '10px' }}>{contactName}</p>
                          <i style={{ color: resumeData.bodyTextColor, fontSize: resumeData.bodyTextSize +2, marginTop: '2px' }} className={iconName} />
                        </a>
                      ) : (
                        <>
                          <div style={{ ...paraStyleCSS, cursor: 'pointer' }} className="FThemeTemplate-account" >
                            <p>{contactName}</p>
                            <i style={{ color: resumeData.bodyTextColor, fontSize: resumeData.bodyTextSize +2}} className={iconName}></i>
                          </div>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>}
        </div>
      </div>
      <div className="FThemeTemplate-padding">
        {/* Section-B */}

        {/* SUMMARY */}
        {
          resumeData.AllSections[0].isSection &&
          <div className="FThemeTemplate-section-B summary-edit">
            <div className="FThemeTemplate-for-heading FThemeTemplate-sub-section-B">
              <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>
                {resumeData.AllSections[0].sectionName}
              </h2>
            </div>
            <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: AllSections[0].summary }} />
          </div>}
        {/* Section-C */}
        <div className="FThemeTemplate-section-C">
          <div className="FThemeTemplate-sub-section-c-left">
            {/* experience | Job */}
            {
              resumeData.AllSections[4].isSection &&
              <div className="FThemeTemplate-for-heading FThemeTemplate-sub-section-c-job job-exp-edit">
                <h2 style={combineHeadingStyle}>{resumeData.AllSections[4].sectionName}</h2>
                <div className='FThemeTemplate-job-secction-details'>
                  {resumeData.AllSections[4].list.map((element) => {
                    const { listId, companyName, jobRole, startDate, endDate, aboutJob } = element;
                    return (
                      <div className="common-section" key={listId}>
                        <p><b style={boldParaStyleCss}>{companyName} | {startDate} - {endDate} </b></p>
                        <p><b style={boldParaStyleCss}>{jobRole}</b></p>
                        <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutJob }} />
                      </div>
                    );
                  })}
                </div>
              </div>}

            {/* projects */}
            {
              resumeData.AllSections[2].isSection &&
              <div className="FThemeTemplate-for-heading FThemeTemplate-projects project-edit">
                <h2 style={combineHeadingStyle}>{resumeData.AllSections[2].sectionName}</h2>
                <div className="FThemeTemplate-projeccts-details">
                  {resumeData.AllSections[2].list.map((element) => {
                    const { listId, projectName, startDate, endDate, aboutProject } = element;
                    return (
                      <div className="common-section" key={listId}>
                        <p><b style={boldParaStyleCss}>{projectName} | {startDate} - {endDate}</b> </p>
                        <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutProject }} />
                      </div>
                    );
                  })}
                </div>
              </div>}
            {AllSections[8].isSection &&
              <div className='FThemeTemplate-for-heading FThemeTemplate-certificate certification-edit'>
                <h2 style={combineHeadingStyle}>{AllSections[8].sectionName}</h2>
                <div className="FThemeTemplate-certificate-details">
                  {AllSections[8].list.map(Project => {
                    const { listId, instituteName, startDate, endDate, certificateName, aboutCertificate } = Project;
                    return (
                      <div className="common-section" key={listId}>
                        <p><b style={boldParaStyleCss}>{instituteName} | {startDate} - {endDate} </b></p>
                        <p><b style={boldParaStyleCss}>{certificateName}</b></p>
                        <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutCertificate }} />
                      </div>
                    )
                  })}
                </div>
              </div>}

            {AllSections[6].isSection && <div className='FThemeTemplate-for-heading FThemeTemplate-languages language-edit'>
              <h2 style={combineHeadingStyle}>{AllSections[6].sectionName}</h2>
              <ul className="FThemeTemplateCommon-list-style">
                {AllSections[6].list.map(languages => {
                  const { listId, languageName, languageProfiency } = languages;
                  return (
                    <li style={paraStyleCSS} key={listId}>
                      <p style={paraStyleCSS}>{languageName} {languageProfiency !== "None" && ` - ${languageProfiency}`}</p>
                    </li>
                  )
                })}
              </ul>
            </div>}
          </div>

          <div className="FThemeTemplate-sub-section-c-right">
            {/* Skills */}
            {
              resumeData.AllSections[3].isSection &&
              <div className="FThemeTemplate-for-heading FThemeTemplate-skils skill-edit">
                <h2 style={combineHeadingStyle}>{resumeData.AllSections[3].sectionName}</h2>
                <ul className='FThemeTemplateCommon-list-style'>
                  {resumeData.AllSections[3].list.map((element, index) => (
                    <li style={paraStyleCSS} key={index}>
                      {element.skillName}
                    </li>
                  ))}
                </ul>
              </div>}

            {/* Education */}
            {
              resumeData.AllSections[5].isSection &&
              <div className='FThemeTemplate-for-heading FThemeTemplate-education education-edit'>
                <h2 style={combineHeadingStyle}>{resumeData.AllSections[5].sectionName}</h2>
                <div className='FThemeTemplate-education-details'>
                  {resumeData.AllSections[5].list.map((element) => {
                    const { listId, collegeName, course, startDate, endDate, aboutEducation } = element;
                    return (
                      <div className="common-section" key={listId}>
                        <p><b style={boldParaStyleCss}>{collegeName} | {startDate} - {endDate} </b></p>
                        <p><b style={boldParaStyleCss}>{course}</b></p>
                        <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutEducation }} />
                      </div>
                    );
                  })}
                </div>
              </div>}
            {AllSections[7].isSection &&
              <div className='FThemeTemplate-for-heading FThemeTemplate-hobbies interest-edit'>
                <h2 style={combineHeadingStyle}>{AllSections[7].sectionName}</h2>
                <ul className="FThemeTemplateCommon-list-style">
                  {AllSections[7].list.map(hobbies => {
                    const { listId, interest } = hobbies;
                    return (
                      <li style={paraStyleCSS} key={listId}>
                        {interest}
                      </li>
                    )
                  })}
                </ul>
              </div>}
          </div>
        </div>
      </div>
    </div >
  );
};
