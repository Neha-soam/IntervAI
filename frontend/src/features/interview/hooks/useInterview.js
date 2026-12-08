import { useContext, useEffect, useRef } from "react";
import {
  getAllInterviewReports,
  generateInterviewReport,
  getInterviewReportById,
  generateResumePdf,
} from "../services/interview.api";
import { InterviewContext } from "../interview.context.jsx";
import { useParams } from "react-router";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  const { interviewId } = useParams();

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, report, reports, setLoading, setReport, setReports } =
    context;

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const runWithLoading = async (asyncFn) => {
    if (isMountedRef.current) {
      setLoading(true);
    }
    try {
      return await asyncFn();
    } catch (error) {
      console.error("Interview hook error:", error);
      throw error;
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  };

  const generateReport = async ({
    selfDescription,
    jobDescription,
    resumeFile,
  }) => {
    return runWithLoading(async () => {
      const response = await generateInterviewReport(
        selfDescription,
        jobDescription,
        resumeFile,
      );
      const generated = response?.data ?? null;
      if (isMountedRef.current && generated) {
        setReport(generated);
      }
      return generated;
    });
  };

  const getReportById = async (interviewId) => {
    return runWithLoading(async () => {
      const response = await getInterviewReportById(interviewId);
      const fetchedReport = response?.data ?? null;
      if (isMountedRef.current && fetchedReport) {
        setReport(fetchedReport);
      }
      return fetchedReport;
    });
  };

  const getAllReports = async () => {
    return runWithLoading(async () => {
      const response = await getAllInterviewReports();
      const fetchedReports = response?.data ?? [];
      if (isMountedRef.current) {
        setReports(fetchedReports);
      }
      return fetchedReports;
    });
  };
  const getResumePdf = async ({ interviewReportId }) => {
    return runWithLoading(async () => {
      const response = await generateResumePdf({ interviewReportId });
      const url = window.URL.createObjectURL(
        new Blob([response], { type: "application/pdf" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "resume.pdf");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    });
  };
  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    } else {
      getAllReports();
    }
  }, [interviewId]);

  return {
    loading,
    report,
    reports,
    generateReport,
    getReportById,
    getAllReports,
    getResumePdf,
  };
};
