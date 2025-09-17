/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Model, Survey } from "survey-react-ui";
import "survey-core/defaultV2.min.css";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchSurveyFormById } from "../../redux/slices/formSlice";

const SurveyPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentForm, fetchLoading, fetchError } = useAppSelector(state => state.form);

  useEffect(() => {
    if (id) {
      dispatch(fetchSurveyFormById(id));
    }
  }, [id, dispatch]);

  if (fetchLoading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Loading survey...</h2>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Error loading survey</h2>
        <p style={{ color: "red" }}>{fetchError}</p>
      </div>
    );
  }

  if (!currentForm) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Form not found</h2>
      </div>
    );
  }

  console.log("🚀 ~ SurveyPage ~ currentForm:", currentForm)
  
  const survey = new Model(currentForm.json_form);

  const handleComplete = (sender: any) => {
    console.log("Survey Results:", sender.data);
    alert("Thanks for completing the survey! Check console for results.");
  };

  survey.onComplete.add(handleComplete);

  return (
    <div style={{ padding: "20px" }}>
      {/* <h2>{currentForm.title || "Survey"}</h2> */}
      <Survey model={survey} />
    </div>
  );
};

export default SurveyPage;
