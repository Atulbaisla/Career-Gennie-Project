import React, { useContext, useEffect, useState } from 'react';
import './MyTemplate.css';
import GlobalContext from '../context/GlobalContext';
import { Link } from 'react-router-dom';
import { Tilt } from 'react-tilt';
import { TemplateData } from '../templates/TemplateData';
import ResumePreviewPopup from '../popup/ResumePreviewPopup';

export default function MyTemplate() {

    const { authtoken, backServer } = useContext(GlobalContext);
    const [myTemplates, setMyTemplates] = useState([]);
    const [isPrevTemplate, setIsPrevTemplate] = useState(false);

    const defaultOptions = {
        reverse: false,
        max: 10,
        perspective: 1000,
        scale: 1.02,
        speed: 1000,
        transition: true,
        axis: null,
        reset: true,
        easing: "cubic-bezier(.03,.98,.52,.99)",
    }

    // Fetch user templates on load
    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                if (!authtoken) return;
                const response = await fetch(`${backServer}/user/templates`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'auth-token': authtoken
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch user data');
                }

                const fetchedData = await response.json();
                setMyTemplates(fetchedData.templates);
            } catch (err) {
                console.error('There was an error fetching user data:', err);
            }
        };

        fetchTemplates();
    }, [authtoken, backServer]);

    // DELETE TEMPLATE - Updated to remove page reload and update state correctly
    const DeleteTemplate = async (tempId) => {
        try {
            const response = await fetch(`${backServer}/dashboard/delete-templates`, {
                method: 'DELETE',
                body: JSON.stringify({ tempId }),
                headers: {
                    'auth-token': authtoken,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                setMyTemplates(prevTemplates => prevTemplates.filter(t => t.liveTempId !== tempId));
            } else {
                console.error('Failed to delete template');
            }
        } catch (error) {
            console.log("Error on deleting templates.", error);
        }
    }

    // EDIT TEMPLATE
    const EditTemplate = (element) => {
        localStorage.removeItem('currentTemplate');
        localStorage.setItem('currentTemplate', JSON.stringify(element));
        window.location.href = "/edit-resume";
    }

    return (
        <div className="my-template">
            {/* POPUPS */}
            {isPrevTemplate ? (
                <ResumePreviewPopup
                    element={isPrevTemplate[0]}
                    cancel={() => setIsPrevTemplate(false)}
                    useTemp={true}
                    funcUseTemp={() => EditTemplate(isPrevTemplate[1])}
                />
            ) : null}

            <div className="my-template-row">
                <h2 className='target-heading'>My <span className='gradient-heading'>Templates</span></h2>

                <div className="all-templates">
                    {myTemplates.length === 0 ? (
                        <div className="default-msg">
                            <p>There are no any templates, please choose from here</p>
                            <Link to="/templates">Choose Templates</Link>
                        </div>
                    ) : (
                        myTemplates.map(template => {
                            const { liveTempId, id } = template;
                            return (
                                <div className="temp-box" key={liveTempId}>
                                    <i
                                        className="fa-regular fa-trash-can delete-temp"
                                        onClick={() => DeleteTemplate(liveTempId)}
                                    ></i>

                                    {TemplateData.map(elem => {
                                        return elem.id === id ? (
                                            <React.Fragment key={elem.id}>
                                                <div className="resume-prev">
                                                    <Tilt options={defaultOptions}>
                                                        <elem.element resumeData={template} />
                                                    </Tilt>
                                                </div>
                                                <div className='buttons'>
                                                    <button
                                                        className="prev-btn"
                                                        onClick={() => setIsPrevTemplate([<elem.element resumeData={template} />, template])}
                                                    >
                                                        <span>Preview</span>
                                                    </button>
                                                    <button
                                                        className="use-btn"
                                                        onClick={() => EditTemplate(template)}
                                                    >
                                                        Use Template
                                                    </button>
                                                </div>
                                            </React.Fragment>
                                        ) : null;
                                    })}
                                </div>
                            )
                        })
                    )}
                </div>
            </div>
        </div>
    )
}
