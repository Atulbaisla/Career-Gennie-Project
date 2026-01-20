import React, { useContext, useState } from 'react';
import GlobalContext from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';
import './Interest.css';
import SaveAlert from '../alerts/SaveAlert';
import { interestList } from '../popup/ArraySuggestions';
import SuggestionPopup from '../popup/SuggestionPopup';
import ResumePreviewPopup from '../popup/ResumePreviewPopup';
import { TemplateData } from '../templates/TemplateData';

export default function Interest({ isLast }) {
    const { currentTemplateData, ChangeListValue, DeleteItem, AddItem, ChangeSectionValue, authtoken, setIsSaveData, backServer } = useContext(GlobalContext);
    const { sectionName, list } = currentTemplateData.AllSections[7];
    const [isInterestSuggestion, setIsInterestSuggestion] = useState("");
    const [isPreview, setIsPreview] = useState(false);

    const navigate = useNavigate();
    const objectData = {
        listId: new Date().getTime().toString(),
        interest: ""
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!authtoken) {
                localStorage.setItem('currentTemplate', JSON.stringify(currentTemplateData));
                isLast && navigate(isLast);
                //RESUME PREVIEW
                !isLast && setIsPreview(
                    <ResumePreviewPopup
                        element={TemplateData.map((element) => {
                            if (element.id === currentTemplateData.id)
                                return <element.element resumeData={currentTemplateData} />;
                        })}
                        cancel={() => setIsPreview(false)}
                    />
                )
                return;
            }

            await fetch(`${backServer}/dashboard/update-templates`, {
                method: "POST",
                body: JSON.stringify(currentTemplateData),
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': authtoken
                }
            })
            setIsSaveData(<SaveAlert status={"show"} alertMsg={"All changes saved"} />);
            setTimeout(() => {
                setIsSaveData(<SaveAlert status={"hide"} alertMsg={"All changes saved"} />);
            }, 800);
            //ALSO SAVE IN LOCAL STORAGE
            localStorage.setItem('currentTemplate', JSON.stringify(currentTemplateData));
            isLast && navigate(isLast);
            //RESUME PREVIEW
            !isLast && setIsPreview(
                <ResumePreviewPopup
                    element={TemplateData.map((element) => {
                        if (element.id === currentTemplateData.id)
                            return <element.element resumeData={currentTemplateData} />;
                    })}
                    cancel={() => setIsPreview(false)}
                />
            )
        } catch (error) {
            console.log("Server error.", error);
        }
    };

    return (
        <>
            {isPreview}
            <div className="interest-form">
                <h2 className="cg-form-h2">Interest</h2>
                <form onSubmit={handleSubmit}>
                    <div className="cg-wrap-inputs">
                        <input type="text" className="cg-form-input" value={sectionName} name='sectionName' onChange={(e) => ChangeSectionValue(e, 7)} placeholder='Section name' />
                        {list.map((element) => {
                            const { interest, listId } = element;
                            return (
                                <React.Fragment key={listId}>
                                    <div className="interest-list">
                                        <input onClick={() => setIsInterestSuggestion(listId)} type="text" name='interest' value={interest} onChange={(e) => ChangeListValue(e, 7, listId)} placeholder='Add interest' />
                                        <i className='fa-solid fa-trash' onClick={() => DeleteItem(7, listId)}></i>
                                    </div>
                                    {isInterestSuggestion === listId ? <SuggestionPopup listArray={interestList} cancel={() => setIsInterestSuggestion("")} PopupId={listId} PopSet={interest} /> : <></>}
                                </React.Fragment>
                            );
                        })}
                    </div>
                    <a className="cg-web-form-fill-btn add-section" onClick={() => AddItem(7, objectData)}><i className='fa-regular fa-plus'></i> Add Section </a>
                    <button className="cg-web-form-fill-btn" type="submit">
                        Save and {isLast ? "Next" : "Preview"}
                        <i className="fa-regular fa-arrow-right" />
                    </button>
                </form>
            </div>
        </>
    );
}