/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { SurveyCreatorComponent, SurveyCreator } from "survey-creator-react";
import "survey-core/defaultV2.min.css";
import "survey-creator-core/survey-creator-core.min.css";
import { useNavigate } from "react-router-dom";
import { createSurveyForm } from "../../redux/slices/formSlice";
import { useAppDispatch } from "../../redux";
import { DASHBOARD_ROUTER } from "../../constant/routerConstant";

const BuilderPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [creator] = useState(
    new SurveyCreator({
      showLogicTab: true, // enables logic tab
    })
  );

  //   const handleSave = () => {
  // const surveyJson = (creator as any).JSON;
  // console.log("Survey JSON:", surveyJson);
  // alert("Form saved! Check console for JSON.");
  //   };

  const handleSave = () => {
    const surveyJson = (creator as any).JSON;
    console.log("🚀 ~ handleSave ~ surveyJson:", surveyJson)

    // Fake ID
    // const formId = Date.now().toString();

    // const publishedForm = {
    //   title: surveyJson.title || "Untitled Survey",
    //   json: surveyJson,
    // };

    dispatch(createSurveyForm(surveyJson))
    .then((res) => {
      console.log("🚀 ~ handleSave ~ res:", res)
      navigate(DASHBOARD_ROUTER)
    })
    .catch((err) => {
      console.log("🚀 ~ handleSave ~ err:", err)
    })

    // Save in localStorage
    // const stored = localStorage.getItem("publishedForms");
    // const forms = stored ? JSON.parse(stored) : [];
    // forms.push(publishedForm);
    // localStorage.setItem("publishedForms", JSON.stringify(forms));

    // alert(`Form published! Open /survey/${formId} to preview`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "20px"
      }}>
        <h2 style={{ margin: 0 }}>SurveyJS Form Builder</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              cursor: "pointer",
              padding: "10px 16px",
              backgroundColor: "#6c757d",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              cursor: "pointer",
              padding: "10px 16px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Publish Form
          </button>
        </div>
      </div>
      <div style={{ height: "80vh" }}>
        <SurveyCreatorComponent creator={creator} />
      </div>
    </div>
  );
};

export default BuilderPage;
