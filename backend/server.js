require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/db");
// const invokeGeminiAi = require("./src/services/ai.service")
const{resume,selfDescription,jobDescription}=require("./src/services/temp");
const generateInterviewReport = require("./src/services/ai.service");
connectToDB();
generateInterviewReport({resume,selfDescription,jobDescription});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
