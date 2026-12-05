import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});
/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview/");

  return response.data;
};
/**
 * @description Service to generate interview report based on user self description,resume and job description
 */
export const generateInterviewReport = async (
  selfDescription,
  jobDescription,
  resumeFile,
) => {
  const formData = new FormData();
  formData.append("selfDescription", selfDescription);
  formData.append("jobDescription", jobDescription);
  if (resumeFile) {
    formData.append("resume", resumeFile);
  }
  const response = await api.post("/api/interview", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
/**
 * @description Service to get interview report based on interviewId
 */
export const getInterviewReportById = async (interviewId) => {
  const response = await api.get(`/api/interview/${interviewId}`);
  return response.data;
};
