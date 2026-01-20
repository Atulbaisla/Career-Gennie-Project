import React, { useContext, useState } from 'react';
import GlobalContext from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';
import '../Resume-process-css/education.css'
import SaveAlert from '../alerts/SaveAlert';
import { AiTextPopup } from '../popup/AiTextPopup';
import ProjectJobEduTextEditor from '../popup/ProjectJobEduTextEditor';
import MonthYearPicker from '../popup/MonthYearPicker';
import ResumePreviewPopup from '../popup/ResumePreviewPopup';
import { TemplateData } from '../templates/TemplateData';

export default function JobExp({ isLast }) {
  const [aiTextSuggestion, setAiTextSuggestion] = useState(false);
  const { currentTemplateData, DeleteItem, AddItem, ChangeListValue, ChangeSectionValue, authtoken, setIsSaveData, backServer } = useContext(GlobalContext);
  const index = 5;
  const { sectionName, list } = currentTemplateData.AllSections[index];
  const [isMonthYearPopup, setIsMonthYearPopup] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const navigate = useNavigate();
  const objectData = {
    listId: new Date().getTime().toString(),
    collegeName: "College Name",
    course: "Your course",
    startDate: "10-12-2020",
    endDate: "12-12-2020",
    aboutEducation: "Description"
  }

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

  const handleTextChange = (newText, listId) => {
    ChangeListValue({ target: { name: 'aboutEducation', value: newText } }, index, listId)
    setAiTextSuggestion(false);
  }

  return (
    <>
      {isPreview}
      <div className="education-form">
        <h2 className="cg-form-h2">Education</h2>
        <form action="" onSubmit={handleSubmit}>
          <div className="cg-wrap-inputs">
            <input className="cg-form-input" type="text" name="sectionName" value={sectionName} placeholder='Section Name' onChange={(e) => ChangeSectionValue(e, index)} required />
            {list.map((element) => {
              const { listId, collegeName, course, startDate, endDate, aboutEducation } = element;

              return (
                <div className="education-content" key={listId}>
                  <input className="cg-form-input" type="text" name="collegeName" value={collegeName} onChange={(e) => ChangeListValue(e, index, listId)} placeholder='College Name' required />
                  <input className="cg-form-input" type="text" name="course" value={course} onChange={(e) => ChangeListValue(e, index, listId)} placeholder='Education Role' required />
                  <div className='education-form-section-pic-date'>
                    <div className="month-year-pickers">
                      <div className="start-end-date" onClick={() => setIsMonthYearPopup({ listId, isStartDate: true })}>
                        <p>{startDate}</p>
                        <i class="fa-regular fa-calendar-range"></i>
                      </div>
                      {isMonthYearPopup.listId === listId && isMonthYearPopup.isStartDate ? <MonthYearPicker cancel={() => setIsMonthYearPopup(false)} startingDate={true} listId={listId} sectionIndex={index} name={"startDate"} /> : <></>}
                    </div>
                    <div className="month-year-pickers">
                      <div className="start-end-date" onClick={() => setIsMonthYearPopup({ listId, isStartDate: false })}>
                        <p>{endDate}</p>
                        <i class="fa-regular fa-calendar-range"></i>
                      </div>
                      {isMonthYearPopup.listId === listId && !isMonthYearPopup.isStartDate ? <MonthYearPicker cancel={() => setIsMonthYearPopup(false)} startingDate={false} listId={listId} sectionIndex={index} name={"endDate"} /> : <></>}
                    </div>
                  </div>
                  <div className="cg-text-editor">

                    {/*texteditor*/}

                    <ProjectJobEduTextEditor type="text" name="aboutEducation"
                      value={aboutEducation}
                      onChange={(newText) => handleTextChange(newText, listId)}
                      required />

                    <div className="cg-ai-text-suggestion" title='Use AI to enhance your content.' onClick={() => setAiTextSuggestion(listId)}>
                    <div className="ai-text-animated-line">
                                <i className="fa-light fa-sparkles"></i>
                                <p>Generate text</p>
                            </div>
                    </div>
                    {aiTextSuggestion === listId && (
                      <AiTextPopup
                        prompt={aboutEducation}
                        cancel={() => setAiTextSuggestion(false)}
                        onTextChange={(newText) => handleTextChange(newText, listId)}
                      />
                    )}
                  </div>

                  <div className='education-del-add-button'>
                    <hr />
                    <a onClick={() => DeleteItem(index, listId)} ><i className='fa-solid fa-trash'></i></a>
                  </div>
                </div>


              )
            })}
          </div>
          <a className="cg-web-form-fill-btn add-section" onClick={() => AddItem(index, objectData)}><i className='fa-regular fa-plus'></i> Add Section</a>
          <button className="cg-web-form-fill-btn" type='submit'>
            Save and {isLast ? "Next" : "Preview"}
            <i className="fa-regular fa-arrow-right" />
          </button>
        </form >
      </div >
    </>
  )
}
