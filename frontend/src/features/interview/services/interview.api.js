import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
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
  const response = await api.get(`/api/interview/report/${interviewId}`);
  return response.data;
};
/**
 * @description Service to generate resume pdf based on user self description, resume and job description
 */
export const generateResumePdf = async ({ interviewReportId }) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewReportId}`,
    null,
    {
      responseType: "blob", // Important for handling binary data
    },
  );
  return response.data;
};
