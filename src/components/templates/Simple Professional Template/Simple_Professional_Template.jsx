import React, { useContext } from 'react'
import './Simple_Professional_Template.css'
import { QRCodeCanvas } from 'qrcode.react';
import GlobalContext from '../../context/GlobalContext';

export default function Simple_Professional_Template({ resumeData }) {
    const { AllSections, themeColor, isQRCode, resumeStyle, qrPosition } = resumeData;
    const { vertical, horizontal, X, Y } = qrPosition;

    const { liveTemplateURL } = useContext(GlobalContext);

    const headingStyleCSS = {
        fontFamily: resumeData.headingTextFont,
        color: resumeData.headingTextColor,
    }
    const { backgroundPattern } = resumeStyle;

    const paraStyleCSS = {
        fontFamily: resumeData.bodyTextFont,
        color: resumeData.bodyTextColor,
        fontSize: `${resumeData.bodyTextSize}px`,
        lineHeight: `${resumeData.bodyTextSize + 8}px`
    }

    const boldParaStyleCss = {
        ...paraStyleCSS, fontSize: `${resumeData.bodyTextSize + 2}px`
    }

    const combineHeadingStyle = { ...headingStyleCSS, fontSize: `${resumeData.headingTextSize}px` }
    return (
        <div className='simple-professional-template' style={{ backgroundImage: `url("/background-pattern/${backgroundPattern}")` }}>
            {
                isQRCode && <div className="resume-qr-code" style={{ [vertical]: `${Y}px`, [horizontal]: `${X}px` }}>
                    <QRCodeCanvas value={liveTemplateURL} size={"50"} />
                </div>
            }

            <div className='left-column'>
                <div className='personal-details personal-edit'>
                    <h1 style={headingStyleCSS}>{resumeData.userName}</h1>
                    <h4 style={{ ...headingStyleCSS, fontSize: `${resumeData.bodyTextSize + 4}px` }}>{resumeData.userJobRole}</h4>

                    <div className='profile-img'
                        style={{
                            backgroundImage: `url(${resumeData.profileImage})`,
                        }}>
                    </div>
                </div>
                {AllSections[1].isSection && <div className='contact-details contact-edit'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[1].sectionName}</h2>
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
                                            style={{ display: 'flex' }}
                                        >
                                            <i style={{ color: resumeData.themeColor, fontSize: resumeData.bodyTextSize +2 }} className={iconName} />
                                            <p style={paraStyleCSS}>{contactName}</p>
                                        </a>
                                    ) : (
                                        <>
                                            <i style={{ color: resumeData.themeColor, fontSize: resumeData.bodyTextSize +2 }} className={iconName} />
                                            <p style={paraStyleCSS}>{contactName}</p>
                                        </>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>}

                {AllSections[0].isSection && <div className='summary-information summary-edit'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[0].sectionName}</h2>
                    <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: AllSections[0].summary }} />
                </div>}

                {AllSections[3].isSection && <div className='skill-edit common-list-styling'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[3].sectionName}</h2>
                    <ul>
                        {AllSections[3].list.map(skill => {
                            const { listId, skillName } = skill;
                            return (
                                <li key={listId}>
                                    <span className='list-dots' style={{ backgroundColor: themeColor }}></span>
                                    <p style={paraStyleCSS}>{skillName}</p>
                                </li>
                            )
                        })}
                    </ul>
                </div>}

                {AllSections[7].isSection && <div className='interest-edit common-list-styling'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[7].sectionName}</h2>
                    <ul>
                        {AllSections[7].list.map(hobbies => {
                            const { listId, interest } = hobbies;
                            return (
                                <li key={listId}>
                                    <span className='list-dots' style={{ backgroundColor: themeColor }}></span>
                                    <p style={paraStyleCSS}> {interest}</p>
                                </li>
                            )
                        })}
                    </ul>
                </div>}
            </div>
            <div className='right-column'>
                {AllSections[5].isSection && <div className='education-edit common-section'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[5].sectionName}</h2>
                    {AllSections[5].list.map(Education => {
                        const { listId, collegeName, course, startDate, endDate, aboutEducation } = Education;
                        return (
                            <div className='common-details' style={{ borderColor: themeColor }} key={listId}>
                                <span className='chain-type-dots' style={{ backgroundColor: themeColor }}></span>
                                <p><b style={boldParaStyleCss}>{course}</b></p>
                                <p className='common-level'><span className='all-name-section-wdt' ><b style={boldParaStyleCss}>{collegeName}</b></span><span className='all-name-section-date'><b style={boldParaStyleCss}>{startDate} - {endDate}</b></span></p>
                                <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutEducation }} />
                            </div>
                        )
                    })}
                </div>}

                {AllSections[4].isSection && <div className='job-exp-edit common-section'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[4].sectionName}</h2>
                    {AllSections[4].list.map(Experience => {
                        const { listId, companyName, jobRole, startDate, endDate, aboutJob } = Experience;
                        return (
                            <div className='common-details' style={{ borderColor: themeColor }} key={listId}>
                                <span className='chain-type-dots' style={{ backgroundColor: themeColor }}></span>
                                <p><b style={boldParaStyleCss}>{jobRole}</b></p>
                                <p className='common-level'><span className='all-name-section-wdt'> <b style={boldParaStyleCss}>{companyName} </b></span><span className='all-name-section-date'><b style={boldParaStyleCss}>{startDate} - {endDate}</b></span></p>
                                <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutJob }} />
                            </div>
                        )
                    })}
                </div>}

                {AllSections[2].isSection && <div className='project-edit common-section'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[2].sectionName}</h2>
                    {AllSections[2].list.map(Project => {
                        const { listId, projectName, startDate, endDate, aboutProject } = Project;
                        return (
                            <div className='common-details' style={{ borderColor: themeColor }} key={listId}>
                                <span className='chain-type-dots' style={{ backgroundColor: themeColor }}></span>
                                <p className='common-level'> <span className='all-name-section-wdt'> <b style={boldParaStyleCss} >{projectName} </b></span> <span className='all-name-section-date'><b style={boldParaStyleCss}>{startDate} - {endDate}</b></span></p>
                                <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutProject }} />
                            </div>
                        )
                    })}
                </div>}

                {AllSections[8].isSection && <div className='certification-edit common-section'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[8].sectionName}</h2>
                    {AllSections[8].list.map(Project => {
                        const { listId, instituteName, startDate, endDate, certificateName, aboutCertificate } = Project;
                        return (
                            <div className='common-details' style={{ borderColor: themeColor }} key={listId}>
                                <span className='chain-type-dots' style={{ backgroundColor: themeColor }}></span>
                                <p><b style={boldParaStyleCss}>{certificateName}</b></p>
                                <p className='common-level'><span className='all-name-section-wdt'> <b style={boldParaStyleCss}>{instituteName} </b></span><span className='all-name-section-date'><b style={boldParaStyleCss}>{startDate} - {endDate}</b></span></p>
                                <p style={paraStyleCSS} dangerouslySetInnerHTML={{ __html: aboutCertificate }} />
                            </div>
                        )
                    })}
                </div>}

                {AllSections[6].isSection && <div className='language-edit common-list-styling'>
                    <h2 style={{ ...combineHeadingStyle, borderColor: themeColor }}>{AllSections[6].sectionName}</h2>
                    <ul>
                        {AllSections[6].list.map(languages => {
                            const { listId, languageName, languageProfiency } = languages;
                            return (
                                <li key={listId}>
                                    <span className='list-dots' style={{ backgroundColor: themeColor }}></span>
                                    <p style={paraStyleCSS}>{languageName} {languageProfiency !== "None" && ` - ${languageProfiency}`}</p>
                                </li>
                            )
                        })}
                    </ul>
                </div>}
            </div>
        </div>
    )
}


