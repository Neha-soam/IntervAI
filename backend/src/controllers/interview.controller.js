const pdfPasre = require("pdf-parse");
const generateInterviewReport = require("../services/ai.service");
const interviewReportModel = require("../model/interviewReport.model");
/**
 * @description Controller to generate interview report based on user self description, resume pdf and job description
 */
async function generateInterviewReportController(req, res) {
  const resumeFile = req.file; // Access the uploaded resume file
  if (!resumeFile) {
    return res.status(400).json({ message: "Resume file is required" });
  }
  const resumeContent = await new pdfPasre.PDFParse(
    resumeFile.buffer,
  ).getText();
  // Process the resume content to generate the interview report
  const { jobDescription, selfDescription } = req.body;
  if (!jobDescription || !selfDescription) {
    return res
      .status(400)
      .json({ message: "Job description and self description are required" });
  }
  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    jobDescription,
    selfDescription,
  });

  const interviewReport = await interviewReportModel.create({
    user: req.user.id,
    resume: resumeContent,
    jobDescription,
    selfDescription,
    ...interviewReportByAi,
  });
  return res
    .status(200)
    .json({
      message: "Interview report generated successfully",
      data: interviewReport,
    });
}
/**
 * @description Controller to get interview report based on interviewId
 */
async function getInterviewReportByIdController(req, res) {
  const { interviewId } = req.params;
  const interviewReport = await interviewReportModel.findById({ _id: interviewId, user: req.user.id });
  if (!interviewReport) {
    return res.status(404).json({ message: "Interview report not found" });
  }
  return res.status(200).json({ data: interviewReport });
}
/**
 * @description Controller to get all interview reports of a logged in user
 */
async function getAllInterviewReportsController(req, res) {
  const interviewReports = await interviewReportModel.find({ user : req.user.id }).sort({createdAt:-1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan").sort({ createdAt: -1 });
  return res.status(200).json({ data: interviewReports });
}
module.exports = { generateInterviewReportController, getInterviewReportByIdController };
