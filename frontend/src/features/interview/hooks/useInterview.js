import {
  getAllInterviewReports,
  generateInterviewReport,
  getInterviewReportById,
} from "../services/interview.api";
import { useContext } from "react";
import { InterviewContext } from "../interview.context.jsx";
export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }
  const { loading, report, reports, setLoading, setReport, setReports } =
    context;
  const generateReport = async ({
    selfDescription,
    jobDescription,
    resumeFile,
  }) => {
    setLoading(true);

    try {
      const response = await generateInterviewReport(
        selfDescription,
        jobDescription,
        resumeFile,
      );
      setReport(response.interviewReport);
      return response.interviewReport;
    } catch (error) {
      console.error("Error generating interview report:", error);
      throw error
    } finally {
      setLoading(false);
    }
  };
  const getReportById = async (interviewId) => {
    setLoading(true);
    try {
      const response = await getInterviewReportById(interviewId);
      setReport(response.interviewReport);
    } catch (error) {
      console.error("Error fetching interview report:", error);
      throw error
    } finally {
      setLoading(false);
    }
  };
  const getAllReports = async () => {
    setLoading(true);
    try {
      const response = await getAllInterviewReports();
      setReports(response.interviewReports);
    } catch (error) {
      console.error("Error fetching interview reports:", error);
      throw error
    } finally {
      setLoading(false);
    }
  };
  return {
    loading,
    report,
    reports,
    generateReport,
    getReportById,
    getAllReports,
  };
};
