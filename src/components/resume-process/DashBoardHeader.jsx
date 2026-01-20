import { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Resume-process-css/dashboardheader.css';
import './GlobalForm.css';
import PersonalDetails from './PersonalDetails';
import Summary from './Summary';
import ContactInfo from './ContactInfo';
import Project from './Project';
import Skills from './Skills';
import Education from './Education';
import JobExp from './JobExp';
import LeftBar from './Leftbar';
import Language from './Language';
import Interest from './Interest';
import Certificate from './Certificate';
import ResumeDashboard from './ResumeDashboard';
import '../Resume-process-css/dashboardform.css';
import GlobalContext from '../context/GlobalContext';
import { TemplateData } from '../templates/TemplateData';

export default function DashBoardHeader() {

  const { currentTemplateData, isSidebarPop, setCurrentTemplateData } = useContext(GlobalContext);
  const { AllSections } = currentTemplateData;
  const [editHeader, setEditHeader] = useState("personal-info");
  const [curComp, setCurComp] = useState(<PersonalDetails />);
  const [highlightSectionClass, setHighlightSectionClass] = useState("personal-route");
  const allCompDataArr = [
    {
      name: "Personal Info",
      curComponent: PersonalDetails,
      highlightClass: "personal-route",
      activeClass: "personal-info",
      path: "/edit-resume",
      tempIn: null
    },
    AllSections[0].isSection && {
      name: "Summary",
      curComponent: Summary,
      highlightClass: "summary-route",
      activeClass: "summary",
      path: "/edit-resume/summary",
      tempIn: 0
    },
    AllSections[1].isSection && {
      name: "Contact Info",
      curComponent: ContactInfo,
      highlightClass: "contact-route",
      activeClass: "contact-info",
      path: "/edit-resume/contact-info",
      tempIn: 1
    },
    AllSections[2].isSection && {
      name: "Projects",
      curComponent: Project,
      highlightClass: "project-route",
      activeClass: "project",
      path: "/edit-resume/project",
      tempIn: 2
    },
    AllSections[3].isSection && {
      name: "Skills",
      curComponent: Skills,
      highlightClass: "skills-route",
      activeClass: "skills",
      path: "/edit-resume/skills",
      tempIn: 3
    },
    AllSections[5].isSection && {
      name: "Education",
      curComponent: Education,
      highlightClass: "education-route",
      activeClass: "education",
      path: "/edit-resume/education",
      tempIn: 5
    },
    AllSections[4].isSection && {
      name: "Experience",
      curComponent: JobExp,
      highlightClass: "job-exp-route",
      activeClass: "job-exp",
      path: "/edit-resume/job-exp",
      tempIn: 4
    },
    AllSections[8].isSection && {
      name: "Certificate",
      curComponent: Certificate,
      highlightClass: "certificate-route",
      activeClass: "certificate",
      path: "/edit-resume/certificate",
      tempIn: 8
    },
    AllSections[6].isSection && {
      name: "Language",
      curComponent: Language,
      highlightClass: "language-route",
      activeClass: "language",
      path: "/edit-resume/language",
      tempIn: 6
    },
    AllSections[7].isSection && {
      name: "Interest",
      curComponent: Interest,
      highlightClass: "interest-route",
      activeClass: "interest",
      path: "/edit-resume/interest",
      tempIn: 7
    },
  ].filter(Boolean);

  const location = useLocation();

  useEffect(() => {
    try {
      allCompDataArr.map((element, index) => {
        const { highlightClass, activeClass, path, tempIn } = element;
        const isLast = index === allCompDataArr.length - 1;
        const lastIndex = allCompDataArr.length - 1;
        const nextIndex = index + 1;
        switch (location.pathname) {
          case path:
            setEditHeader(activeClass);
            setCurComp(<element.curComponent isLast={!isLast && allCompDataArr[nextIndex].path} />);
            setHighlightSectionClass(highlightClass);
            for (let i = index; i > 0; i--) {
              const { tempIn } = allCompDataArr[i - 1];
              if (i === 1) {
                setCurrentTemplateData({ ...currentTemplateData, isPersonaldetailschange: !currentTemplateData.isPersonaldetailschange ? "fas fa-exclamation-circle iserror" : currentTemplateData.isPersonaldetailschange })
                continue;
              }

              setCurrentTemplateData(prevData => {
                const newData = { ...prevData };
                newData.AllSections[tempIn] = { ...newData.AllSections[tempIn], isSectionDetailsChanges: (!AllSections[tempIn].isSectionDetailsChanges || AllSections[tempIn].isSectionDetailsChanges === "visited") ? "fas fa-exclamation-circle iserror" : AllSections[tempIn].isSectionDetailsChanges };
                return newData;
              })
            }

            if (AllSections[allCompDataArr[lastIndex].tempIn].isSectionDetailsChanges === "visited") {
              setCurrentTemplateData(prevData => {
                const newData = { ...prevData };
                newData.AllSections[allCompDataArr[lastIndex].tempIn] = { ...newData.AllSections[allCompDataArr[lastIndex].tempIn], isSectionDetailsChanges: "fas fa-exclamation-circle iserror" };
                return newData;
              })
            }

            tempIn && setCurrentTemplateData(prevData => {
              const newData = { ...prevData };
              newData.AllSections[tempIn] = { ...newData.AllSections[tempIn], isSectionDetailsChanges: !AllSections[tempIn].isSectionDetailsChanges ? "visited" : AllSections[tempIn].isSectionDetailsChanges };
              return newData;
            })
            break;
        }
      })
    } catch (err) {
      console.log("Error: ", err);
    }
  }, [location.pathname]);

  return (
    <>
      <div className='Full-page'>
        <LeftBar />
        <div className="cv-right-dashboard">
          <div className="resume-process-navbar">
            <Link className={editHeader === "personal-info" ? "active-page" : ""} to="/edit-resume">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                <path opacity="0.4" d="M19.6221 4.56564C19.8457 4.32342 19.9574 4.20232 20.0762 4.13168C20.3628 3.96123 20.7157 3.95593 21.0071 4.1177C21.1279 4.18474 21.2431 4.30244 21.4735 4.53783C21.7039 4.77322 21.8192 4.89092 21.8848 5.01428C22.0431 5.31194 22.038 5.67244 21.8711 5.96521C21.8019 6.08655 21.6834 6.20073 21.4463 6.4291L18.6252 9.14629C18.1759 9.57906 17.9512 9.79545 17.6704 9.90512C17.3896 10.0148 17.081 10.0067 16.4636 9.99057L16.3796 9.98838C16.1917 9.98346 16.0977 9.98101 16.0431 9.91901C15.9885 9.85702 15.9959 9.7613 16.0108 9.56985L16.0189 9.4659C16.0609 8.92706 16.0819 8.65765 16.1871 8.41547C16.2923 8.17328 16.4738 7.97664 16.8368 7.58335L19.6221 4.56564Z" fill="currentColor"></path>
                <path opacity="0.4" d="M5.18007 15.2964C3.92249 16.0335 0.625213 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z" fill="currentColor"></path>
                <path d="M5.18007 15.2964C3.92249 16.0335 0.625213 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M14 7C14 9.20914 12.2091 11 10 11C7.79086 11 6 9.20914 6 7C6 4.79086 7.79086 3 10 3C12.2091 3 14 4.79086 14 7Z" stroke="currentColor" strokeWidth="1.5"></path>
                <path d="M19.6221 4.56564C19.8457 4.32342 19.9574 4.20232 20.0762 4.13168C20.3628 3.96123 20.7157 3.95593 21.0071 4.1177C21.1279 4.18474 21.2431 4.30244 21.4735 4.53783C21.7039 4.77322 21.8192 4.89092 21.8848 5.01428C22.0431 5.31194 22.038 5.67244 21.8711 5.96521C21.8019 6.08655 21.6834 6.20073 21.4463 6.4291L18.6252 9.14629C18.1759 9.57906 17.9512 9.79545 17.6704 9.90512C17.3896 10.0148 17.081 10.0067 16.4636 9.99057L16.3796 9.98838C16.1917 9.98346 16.0977 9.98101 16.0431 9.91901C15.9885 9.85702 15.9959 9.7613 16.0108 9.56985L16.0189 9.4659C16.0609 8.92706 16.0819 8.65765 16.1871 8.41547C16.2923 8.17328 16.4738 7.97664 16.8368 7.58335L19.6221 4.56564Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
              </svg>
              <span>Personal Info</span>
              {currentTemplateData.isPersonaldetailschange && <i className={currentTemplateData.isPersonaldetailschange} />}
            </Link>
            {
              AllSections[0].isSection &&
              <Link className={editHeader === "summary" ? "active-page" : ""} to="/edit-resume/summary">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                  <path opacity="0.4" d="M3.58579 9.91421C4.17157 10.5 5.11438 10.5 7 10.5C8.88562 10.5 9.82843 10.5 10.4142 9.91421C11 9.32843 11 8.38562 11 6.5C11 4.61438 11 3.67157 10.4142 3.08579C9.82843 2.5 8.88562 2.5 7 2.5C5.11438 2.5 4.17157 2.5 3.58579 3.08579C3 3.67157 3 4.61438 3 6.5C3 8.38562 3 9.32843 3.58579 9.91421Z" fill="currentColor"></path>
                  <path d="M15 3.5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M15 9.5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M3 15.5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M3 21.5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M3.58579 9.91421C4.17157 10.5 5.11438 10.5 7 10.5C8.88562 10.5 9.82843 10.5 10.4142 9.91421C11 9.32843 11 8.38562 11 6.5C11 4.61438 11 3.67157 10.4142 3.08579C9.82843 2.5 8.88562 2.5 7 2.5C5.11438 2.5 4.17157 2.5 3.58579 3.08579C3 3.67157 3 4.61438 3 6.5C3 8.38562 3 9.32843 3.58579 9.91421Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
                <span>
                  Summary
                </span>
                {AllSections[0].isSectionDetailsChanges && <i className={AllSections[0].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[1].isSection &&
              <Link className={editHeader === "contact-info" ? "active-page" : ""} to="/edit-resume/contact-info">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                  <path opacity="0.4" d="M9.15825 5.71223L8.7556 4.80625C8.49232 4.21388 8.36068 3.91768 8.1638 3.69101C7.91707 3.40694 7.59547 3.19794 7.23567 3.08785C6.94858 3 6.62446 3 5.97621 3C5.02791 3 4.55375 3 4.15573 3.18229C3.68687 3.39702 3.26343 3.86328 3.09473 4.3506C2.95151 4.76429 2.99253 5.18943 3.07458 6.0397C3.94791 15.0902 8.90981 20.0521 17.9603 20.9254C18.8106 21.0075 19.2357 21.0485 19.6494 20.9053C20.1367 20.7366 20.603 20.3131 20.8177 19.8443C21 19.4462 21 18.9721 21 18.0238C21 17.3755 21 17.0514 20.9122 16.7643C20.8021 16.4045 20.5931 16.0829 20.309 15.8362C20.0823 15.6393 19.7861 15.5077 19.1937 15.2444L18.2878 14.8417C17.6462 14.5566 17.3255 14.4141 16.9995 14.3831C16.6876 14.3534 16.3731 14.3972 16.0811 14.5109C15.776 14.6297 15.5063 14.8544 14.967 15.3038C14.4301 15.7512 14.1617 15.9749 13.8337 16.0947C13.543 16.2009 13.1586 16.2403 12.8523 16.1951C12.5069 16.1442 12.2423 16.0029 11.7133 15.7201C10.0672 14.8405 9.15953 13.9328 8.27986 12.2867C7.99714 11.7577 7.85578 11.4931 7.80487 11.1477C7.75974 10.8414 7.79908 10.457 7.9053 10.1663C8.02512 9.83828 8.24881 9.56986 8.69619 9.033C9.14562 8.49368 9.37034 8.22402 9.48915 7.91891C9.60285 7.62694 9.64661 7.3124 9.61694 7.00048C9.58594 6.67452 9.44338 6.35376 9.15825 5.71223Z" fill="currentColor"></path>
                  <path d="M13 7.5L15.5 10L21 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M9.15825 5.71223L8.7556 4.80625C8.49232 4.21388 8.36068 3.91768 8.1638 3.69101C7.91707 3.40694 7.59547 3.19794 7.23567 3.08785C6.94858 3 6.62446 3 5.97621 3C5.02791 3 4.55375 3 4.15573 3.18229C3.68687 3.39702 3.26343 3.86328 3.09473 4.3506C2.95151 4.76429 2.99253 5.18943 3.07458 6.0397C3.94791 15.0902 8.90981 20.0521 17.9603 20.9254C18.8106 21.0075 19.2357 21.0485 19.6494 20.9053C20.1367 20.7366 20.603 20.3131 20.8177 19.8443C21 19.4462 21 18.9721 21 18.0238C21 17.3755 21 17.0514 20.9122 16.7643C20.8021 16.4045 20.5931 16.0829 20.309 15.8362C20.0823 15.6393 19.7861 15.5077 19.1937 15.2444L18.2878 14.8417C17.6462 14.5566 17.3255 14.4141 16.9995 14.3831C16.6876 14.3534 16.3731 14.3972 16.0811 14.5109C15.776 14.6297 15.5063 14.8544 14.967 15.3038C14.4301 15.7512 14.1617 15.9749 13.8337 16.0947C13.543 16.2009 13.1586 16.2403 12.8523 16.1951C12.5069 16.1442 12.2423 16.0029 11.7133 15.7201C10.0672 14.8405 9.15953 13.9328 8.27986 12.2867C7.99714 11.7577 7.85578 11.4931 7.80487 11.1477C7.75974 10.8414 7.79908 10.457 7.9053 10.1663C8.02512 9.83828 8.24881 9.56986 8.69619 9.033C9.14562 8.49368 9.37034 8.22402 9.48915 7.91891C9.60285 7.62694 9.64661 7.3124 9.61694 7.00048C9.58594 6.67452 9.44338 6.35376 9.15825 5.71223Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                </svg>
                <span>Contact Info</span>
                {AllSections[1].isSectionDetailsChanges && <i className={AllSections[1].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[2].isSection &&
              <Link className={editHeader === "project" ? "active-page" : ""} to="/edit-resume/project">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                  <path opacity="0.4" d="M3.5639 10.9896C3.90429 10.1536 5.47248 8.49792 9.06055 8.49792C9.36196 8.49792 10.1526 8.19468 10.1117 6.55168C10.095 5.06667 10.6363 2.12886 12.907 2.00216C13.357 2 13.8461 2 14.3807 2C16.1798 2 17.0793 2 17.7977 2.2522C18.9527 2.65765 19.8637 3.5151 20.2945 4.60214C20.5625 5.27832 20.5625 6.12494 20.5625 7.81818V17C20.5625 17.9293 20.5625 18.394 20.4856 18.7804C20.17 20.3671 18.9296 21.6075 17.3429 21.9231C16.9565 22 16.4918 22 15.5625 22H11.2898C8.02857 22 6.39796 22 5.26557 21.2022C4.94112 20.9736 4.65308 20.7025 4.4102 20.3971C3.5625 19.3313 3.5625 17.7966 3.5625 14.7273V12.1818C3.5625 11.7548 3.5625 11.3586 3.5639 10.9896Z" fill="currentColor"></path>
                  <path d="M16 16.9998L9 16.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M16 12.9998L13 12.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M20.5 14C20.5 17.7712 20.5 19.6569 19.2552 20.8284C18.0104 22 16.0069 22 12 22H11.2273C7.96607 22 6.33546 22 5.20307 21.2022C4.87862 20.9736 4.59058 20.7025 4.3477 20.3971C3.5 19.3313 3.5 17.7966 3.5 14.7273V12.1818C3.5 9.21865 3.5 7.73706 3.96894 6.55375C4.72281 4.65142 6.31714 3.15088 8.33836 2.44135C9.59563 2 11.1698 2 14.3182 2C16.1173 2 17.0168 2 17.7352 2.2522C18.8902 2.65765 19.8012 3.5151 20.232 4.60214C20.5 5.27832 20.5 6.12494 20.5 7.81818V14Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
                  <path d="M3.5 12C3.5 10.1591 4.99238 8.66667 6.83333 8.66667C7.49912 8.66667 8.28404 8.78333 8.93137 8.60988C9.50652 8.45576 9.95576 8.00652 10.1099 7.43136C10.2833 6.78404 10.1667 5.99912 10.1667 5.33333C10.1667 3.49238 11.6591 2 13.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
                <span>Projects</span>
                {AllSections[2].isSectionDetailsChanges && <i className={AllSections[2].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[3].isSection &&
              <Link className={editHeader === "skills" ? "active-page" : ""} to="/edit-resume/skills">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                  <path opacity="0.4" d="M2 5.55664C2 4.15651 2 3.45644 2.27248 2.92166C2.51217 2.45126 2.89462 2.06881 3.36502 1.82912C3.8998 1.55664 4.59987 1.55664 6 1.55664C7.40013 1.55664 8.1002 1.55664 8.63498 1.82912C9.10538 2.06881 9.48783 2.45126 9.72752 2.92166C10 3.45644 10 4.15651 10 5.55664C10 6.95677 10 7.65684 9.72752 8.19162C9.48783 8.66202 9.10538 9.04447 8.63498 9.28416C8.1002 9.55664 7.40013 9.55664 6 9.55664C4.59987 9.55664 3.8998 9.55664 3.36502 9.28416C2.89462 9.04447 2.51217 8.66202 2.27248 8.19162C2 7.65684 2 6.95677 2 5.55664Z" fill="currentColor"></path>
                  <path opacity="0.4" d="M14 17.5566C14 16.1565 14 15.4564 14.2725 14.9216C14.5122 14.4512 14.8946 14.0688 15.365 13.8291C15.8998 13.5566 16.5999 13.5566 18 13.5566C19.4001 13.5566 20.1002 13.5566 20.635 13.8291C21.1054 14.0688 21.4878 14.4512 21.7275 14.9216C22 15.4564 22 16.1565 22 17.5566C22 18.9567 22 19.6568 21.7275 20.1916C21.4878 20.662 21.1054 21.0444 20.635 21.2841C20.1002 21.5566 19.4001 21.5566 18 21.5566C16.5999 21.5566 15.8998 21.5566 15.365 21.2841C14.8946 21.0444 14.5122 20.662 14.2725 20.1916C14 19.6568 14 18.9567 14 17.5566Z" fill="currentColor"></path>
                  <path d="M2 5.55664C2 4.15651 2 3.45644 2.27248 2.92166C2.51217 2.45126 2.89462 2.06881 3.36502 1.82912C3.8998 1.55664 4.59987 1.55664 6 1.55664C7.40013 1.55664 8.1002 1.55664 8.63498 1.82912C9.10538 2.06881 9.48783 2.45126 9.72752 2.92166C10 3.45644 10 4.15651 10 5.55664C10 6.95677 10 7.65684 9.72752 8.19162C9.48783 8.66202 9.10538 9.04447 8.63498 9.28416C8.1002 9.55664 7.40013 9.55664 6 9.55664C4.59987 9.55664 3.8998 9.55664 3.36502 9.28416C2.89462 9.04447 2.51217 8.66202 2.27248 8.19162C2 7.65684 2 6.95677 2 5.55664Z" stroke="currentColor" strokeWidth="1.5"></path>
                  <path d="M2 17.5566C2 16.1565 2 15.4564 2.27248 14.9216C2.51217 14.4512 2.89462 14.0688 3.36502 13.8291C3.8998 13.5566 4.59987 13.5566 6 13.5566C7.40013 13.5566 8.1002 13.5566 8.63498 13.8291C9.10538 14.0688 9.48783 14.4512 9.72752 14.9216C10 15.4564 10 16.1565 10 17.5566C10 18.9567 10 19.6568 9.72752 20.1916C9.48783 20.662 9.10538 21.0444 8.63498 21.2841C8.1002 21.5566 7.40013 21.5566 6 21.5566C4.59987 21.5566 3.8998 21.5566 3.36502 21.2841C2.89462 21.0444 2.51217 20.662 2.27248 20.1916C2 19.6568 2 18.9567 2 17.5566Z" stroke="currentColor" strokeWidth="1.5"></path>
                  <path d="M14 17.5566C14 16.1565 14 15.4564 14.2725 14.9216C14.5122 14.4512 14.8946 14.0688 15.365 13.8291C15.8998 13.5566 16.5999 13.5566 18 13.5566C19.4001 13.5566 20.1002 13.5566 20.635 13.8291C21.1054 14.0688 21.4878 14.4512 21.7275 14.9216C22 15.4564 22 16.1565 22 17.5566C22 18.9567 22 19.6568 21.7275 20.1916C21.4878 20.662 21.1054 21.0444 20.635 21.2841C20.1002 21.5566 19.4001 21.5566 18 21.5566C16.5999 21.5566 15.8998 21.5566 15.365 21.2841C14.8946 21.0444 14.5122 20.662 14.2725 20.1916C14 19.6568 14 18.9567 14 17.5566Z" stroke="currentColor" strokeWidth="1.5"></path>
                  <path d="M20.8679 1.99598L21.5602 2.68835C22.146 3.27413 22.146 4.22388 21.5602 4.80966L17.9328 8.50533C17.6475 8.79068 17.2825 8.98304 16.8858 9.05712L14.6377 9.54513C14.2827 9.62223 13.9666 9.30706 14.0427 8.95189L14.5212 6.71656C14.5953 6.31988 14.7876 5.95488 15.073 5.66953L18.7466 1.99598C19.3323 1.41019 20.2821 1.41019 20.8679 1.99598Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
                <span>Skills</span>
                {AllSections[3].isSectionDetailsChanges && <i className={AllSections[3].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[5].isSection &&
              <Link className={editHeader === "education" ? "active-page" : ""} to="/edit-resume/education">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                  <path opacity="0.4" d="M20.625 14V10C20.625 8.89543 19.7296 8 18.625 8H6.625C4.96815 8 3.625 6.65685 3.625 5V14C3.625 17.7712 3.625 19.6569 4.79657 20.8284C5.96815 22 7.85376 22 11.625 22H12.625C16.3962 22 18.2819 22 19.4534 20.8284C20.625 19.6569 20.625 17.7712 20.625 14Z" fill="currentColor"></path>
                  <path d="M7.625 5H16.125C16.9534 5 17.625 5.67157 17.625 6.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M18.622 2L6.43267 2.00002C5.93571 2.00002 5.42741 2.07294 5.0257 2.36782C3.75198 3.30279 2.77039 5.38801 4.75264 7.2706C5.30921 7.7992 6.08717 7.99082 6.85192 7.99082H18.4085C19.202 7.99082 20.625 8.10439 20.625 10.5273V17.9812C20.625 20.2007 18.8353 22 16.6276 22H7.59746C5.39386 22 3.79119 20.4426 3.66459 18.0713L3.6311 5.16638" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  <path d="M15.125 13H9.125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M12.125 17H9.125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
                <span>Education</span>
                {AllSections[5].isSectionDetailsChanges && <i className={AllSections[5].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[4].isSection &&
              <Link className={editHeader === "job-exp" ? "active-page" : ""} to="/edit-resume/job-exp">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none">
                  <path d="M6.5 9H5.5M10.5 9H9.5M6.5 6H5.5M10.5 6H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  <path d="M18.5 15H17.5M18.5 11H17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  <path d="M14 8V22H18C19.8856 22 20.8284 22 21.4142 21.4142C22 20.8284 22 19.8856 22 18V12C22 10.1144 22 9.17157 21.4142 8.58579C20.8284 8 19.8856 8 18 8H14ZM14 8C14 5.17157 14 3.75736 13.1213 2.87868C12.2426 2 10.8284 2 8 2C5.17157 2 3.75736 2 2.87868 2.87868C2 3.75736 2 5.17157 2 8V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path opacity="0.4" fillRule="evenodd" clipRule="evenodd" d="M14 8V22H8C7.9867 22 7.97344 22 7.9602 22C8.64676 21.9998 9.19289 21.6239 9.68326 21.0983C10.5875 20.1291 9.34046 19.3352 8.62423 18.8793C8.54513 18.8289 8.47251 18.7827 8.40997 18.7408C6.93547 17.7531 5.06453 17.7531 3.59003 18.7408C3.5275 18.7827 3.45487 18.8289 3.37577 18.8793C3.00498 19.1153 2.49191 19.4419 2.20873 19.8366C2 18.961 2 17.7517 2 16V8C2 5.17157 2 3.75736 2.87868 2.87868C3.75736 2 5.17157 2 8 2C10.8284 2 12.2426 2 13.1213 2.87868C14 3.75736 14 5.17157 14 8ZM6 16C7.10457 16 8 15.1046 8 14C8 12.8954 7.10457 12 6 12C4.89543 12 4 12.8954 4 14C4 15.1046 4.89543 16 6 16Z" fill="currentColor"></path>
                  <path d="M8.02332 13.9545C8.02332 15.0583 7.12792 15.953 6.02338 15.953C4.91885 15.953 4.02344 15.0583 4.02344 13.9545C4.02344 12.8508 4.91885 11.9561 6.02338 11.9561C7.12792 11.9561 8.02332 12.8508 8.02332 13.9545Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  <path d="M2.06786 20.2098C3.12621 18.5817 4.8069 17.9715 6.02295 17.9727C7.23901 17.974 8.87044 18.5817 9.92879 20.2098C9.99721 20.3151 10.016 20.4447 9.95432 20.5541C9.70681 20.9927 8.93832 21.863 8.38326 21.922C7.7455 21.9898 6.07718 21.9993 6.02424 21.9996C5.97126 21.9993 4.25145 21.9898 3.6134 21.922C3.05834 21.863 2.28985 20.9927 2.04234 20.5541C1.98059 20.4447 1.99943 20.3151 2.06786 20.2098Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                </svg>
                <span>Experience</span>
                {AllSections[4].isSectionDetailsChanges && <i className={AllSections[4].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[8].isSection &&
              <Link className={editHeader === "certificate" ? "active-page" : ""} to="/edit-resume/certificate">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="injected-svg"
                  data-src="https://cdn.hugeicons.com/icons/certificate-01-duotone-rounded.svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  role="img"
                >
                  <path
                    d="M11.5 22C7.49306 22 5.48959 22 4.2448 20.5355C3 19.0711 3 16.714 3 12C3 7.28596 3 4.92893 4.2448 3.46447C5.48959 2 7.49306 2 11.5 2C15.5069 2 17.5104 2 18.7552 3.46447C19.7572 4.64332 19.9527 6.40054 19.9908 9.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 8.00024H15M8 13.0002H11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    opacity="0.4"
                    d="M3 12C3 7.28596 3 4.92893 4.2448 3.46447C5.48959 2 7.49306 2 11.5 2C15.5069 2 17.5618 2.00015 18.8066 3.46462C20.0514 4.92909 20.0514 7.28611 20.0514 12.0002C20.0514 12.3562 20.0514 12.6988 20.0509 13.0286C19.4373 12.3943 18.5772 12 17.625 12H17.375C15.511 12 14 13.511 14 15.375C14 16.4974 14.5479 17.4918 15.3908 18.1054L14.808 19.9404C14.5857 20.6403 14.4745 20.9903 14.5049 21.2082C14.5522 21.5473 14.771 21.8211 15.0609 21.9383C14.099 22.0002 12.9466 22.0002 11.5514 22.0002C7.54449 22.0002 5.48959 22 4.2448 20.5355C3 19.0711 3 16.714 3 12Z"
                    fill="currentColor"
                  />
                  <path
                    d="M19.6092 18.1056C20.4521 17.492 21 16.4976 21 15.3752C21 13.5113 19.489 12.0002 17.625 12.0002H17.375C15.511 12.0002 14 13.5113 14 15.3752C14 16.4976 14.5479 17.492 15.3908 18.1056M19.6092 18.1056C19.0523 18.5111 18.3666 18.7502 17.625 18.7502H17.375C16.6334 18.7502 15.9477 18.5111 15.3908 18.1056M19.6092 18.1056L20.192 19.9407C20.4143 20.6406 20.5255 20.9905 20.4951 21.2085C20.4318 21.662 20.0619 21.9986 19.6252 22.0002C19.4154 22.001 19.101 21.836 18.4723 21.5061C18.2027 21.3646 18.0679 21.2939 17.93 21.2523C17.649 21.1676 17.351 21.1676 17.07 21.2523C16.9321 21.2939 16.7973 21.3646 16.5277 21.5061C15.899 21.836 15.5846 22.001 15.3748 22.0002C14.9381 21.9986 14.5682 21.662 14.5049 21.2085C14.4745 20.9905 14.5857 20.6406 14.808 19.9407L15.3908 18.1056"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <span>Certificate</span>
                {AllSections[8].isSectionDetailsChanges && <i className={AllSections[8].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[6].isSection &&
              <Link className={editHeader === "language" ? "active-page" : ""} to="/edit-resume/language">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="injected-svg"
                  data-src="https://cdn.hugeicons.com/icons/alphabet-hindi-duotone-rounded.svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  role="img"
                >
                  <path
                    opacity="0.4"
                    d="M11.5997 4.48521C9.91124 3.38637 7.16691 4.34907 5.84289 5.43959C5.67582 5.5772 5.50237 5.70635 5.32532 5.83086C3.52246 7.09882 2 10.6199 2 13C2 14.7573 2.00012 17.6339 5.6 19.4092C9.19988 21.1845 14 18.7942 14 14.4435C14 11.6318 10.8001 10.9288 9.20016 10.9288C12.8 10.3431 14.9486 6.66473 11.5997 4.48521Z"
                    fill="currentColor"
                  />
                  <path
                    d="M5.59988 5.65676C6.79984 4.48521 9.79974 3.3138 11.5997 4.48521C14.9486 6.66473 12.8 10.3431 9.20016 10.9288C10.8001 10.9288 14 11.6318 14 14.4435C14 18.7942 9.19988 21.1845 5.6 19.4092C2.00012 17.6339 2 14.7573 2 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19.0006 10C18.052 13.7503 14.9728 13.2464 13.1992 12.3941"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 5L19 20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 4C17.5 4.43301 19.5 4.86603 22 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Language</span>
                {AllSections[6].isSectionDetailsChanges && <i className={AllSections[6].isSectionDetailsChanges} />}
              </Link>
            }

            {
              AllSections[7].isSection &&
              <Link className={editHeader === "interest" ? "active-page" : ""} to="/edit-resume/interest">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="injected-svg"
                  data-src="https://cdn.hugeicons.com/icons/chess-02-duotone-rounded.svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  role="img"
                >
                  <path
                    d="M11.9261 10.9709C11.9259 11.7713 12.4389 13.0658 13.535 13.9709C15.1824 15.3312 16.0061 16.0114 16.1705 16.2625C16.3586 16.5499 16.3196 16.4655 16.4186 16.7981C16.5051 17.0888 16.5051 17.5053 16.5051 18.3384V18.418C16.5051 18.6145 16.5051 18.7128 16.5222 18.8061C16.547 18.9417 16.5983 19.0704 16.673 19.1842C16.7243 19.2624 16.7911 19.3315 16.9247 19.4697C17.5839 20.1518 17.9134 20.4928 17.9756 20.7758C18.0664 21.189 17.8984 21.6173 17.5564 21.8445C17.3223 22 16.8589 22 15.9322 22H8.54422C7.58276 22 7.10202 22 6.86265 21.8345C6.53376 21.6071 6.37205 21.1915 6.45552 20.7882C6.51627 20.4947 6.86012 20.1429 7.5478 19.4393C7.68717 19.2967 7.75685 19.2254 7.81002 19.1441C7.88297 19.0326 7.93357 18.9067 7.95876 18.7742C7.97713 18.6775 7.97713 18.5755 7.97713 18.3715V15.7159C7.97713 15.0041 7.99687 15.0367 7.51288 14.3782C4.70009 10.5509 6.17304 6.83416 8.96438 5.3968C8.96438 3.65163 9.91301 2.71288 10.824 2.24518C11.2458 2.02863 11.4567 1.92036 11.6914 2.06787C12.2414 2.4135 12.2076 4 11.9261 5C13.134 5 14.1176 6 14.1176 7L15.9886 8.88892C16.3331 9.29888 16.6738 9.72895 16.413 10.3008C16.2448 10.6696 15.8431 10.9938 15.5516 11.264C15.175 11.6132 14.5998 11.6132 14.2232 11.264C13.8813 10.9471 13.6286 10.6824 13.134 10.7787C12.7313 10.8571 12.3404 10.9941 11.9261 10.9709ZM11.9261 10.9709C11.3715 10.9399 10.7166 10.6829 10.0211 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    opacity="0.4"
                    d="M15.9886 8.88892L14.1176 7C14.1176 6 13.134 5 11.9261 5C12.2076 4 12.2414 2.4135 11.6914 2.06787C11.4567 1.92036 11.2458 2.02863 10.824 2.24518C9.91301 2.71288 8.96438 3.65163 8.96438 5.3968C6.17304 6.83416 4.70009 10.5509 7.51288 14.3782L7.52443 14.3939C7.77214 14.7309 7.88454 14.8839 7.93542 15.0551C7.98152 15.2102 7.97713 15.3803 7.97713 15.7159L7.88836 19H16.5776C16.5776 18.167 16.5051 17.0888 16.4186 16.7981C16.3689 16.6312 16.354 16.5693 16.3276 16.5127C16.3015 16.4565 16.2642 16.4056 16.1705 16.2625C16.0061 16.0114 15.1824 15.3312 13.535 13.9709C12.4389 13.0658 11.9259 11.7713 11.9261 10.9709C12.2284 10.9878 12.5181 10.9194 12.8092 10.8508L12.8092 10.8508C12.917 10.8253 13.0251 10.7999 13.134 10.7787C13.6039 10.6872 13.8555 10.9216 14.1727 11.217L14.2232 11.264C14.5998 11.6132 15.175 11.6132 15.5516 11.264C15.5958 11.2231 15.6424 11.181 15.6904 11.1376L15.6904 11.1376C15.9594 10.8946 16.2703 10.6137 16.413 10.3008C16.6738 9.72895 16.3331 9.29888 15.9886 8.88892Z"
                    fill="currentColor"
                  />
                  <path
                    d="M8.54401 21.9993H15.9319C16.8587 21.9993 17.322 21.9993 17.5562 21.8437C17.8982 21.6166 18.0662 21.1883 17.9754 20.7751C17.9132 20.4921 17.5836 20.151 16.9244 19.469L16.9244 19.469C16.7909 19.3308 16.7241 19.2617 16.6728 19.1835C16.6349 19.1258 16.6031 19.0643 16.5776 19H7.88783C7.8657 19.0498 7.83962 19.0978 7.80981 19.1434C7.75664 19.2247 7.68695 19.296 7.54758 19.4386C6.85991 20.1421 6.51606 20.494 6.45531 20.7875C6.37184 21.1908 6.53355 21.6064 6.86244 21.8338C7.10181 21.9993 7.58254 21.9993 8.54401 21.9993Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Interest</span>
                {AllSections[7].isSectionDetailsChanges && <i className={AllSections[7].isSectionDetailsChanges} />}
              </Link>
            }
          </div>
          <ResumeDashboard highlightSectionClassName={highlightSectionClass} />
          <div className={`cv-all-forms ${isSidebarPop && "hide-form"}`}>
            {curComp}
          </div>
          <div className={`mobile-resume-prev ${isSidebarPop && "show-cv-prev"}`}>
            <div className="cv-prev">
              {TemplateData.map((element) => {
                if (element.id === currentTemplateData.id) {
                  return <element.element key={element.id} resumeData={currentTemplateData} />;
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
