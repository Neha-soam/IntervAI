const express = require("express");
const app = express();
const cors = require("cors");
app.use(
  cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    credentials: true,
  }),
);
const interviewRouter = require("./routes/interview.routes");
const cookieParser = require("cookie-parser");
app.use(express.json());
app.use(cookieParser());
/*require all the routes */
const authRoutes = require("./routes/auth.routes");
/*use the routes */
app.use("/api/auth", authRoutes);
app.use("/api/interview", interviewRouter);
module.exports = app;
