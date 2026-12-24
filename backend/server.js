const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");

dotenv.config();


console.log(
  "Gemini API key loaded:",
  !!process.env.GEMINI_API_KEY
);

// const path = require("path")

const errorHandler = require("./middleware/errorMiddleware");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const uploadRoute = require("./routes/uploadRoute");
const deleteResumeRoute = require("./routes/deleteResumeRoute");
const getRusumeRoute = require("./routes/getResumeRoute");

const aiRoute = require("./routes/aiRoutes");

const jobMatchRoute = require("./routes/jobMatchRoute");

const interviewRoute = require("./routes/interviewRoute");

const interviewEvaluateRoute = require("./routes/interviewEvaluateRoute");

const interviewHistoryRoute = require("./routes/interviewHistoryRoute");

const careerRoadmapRoute = require("./routes/careerRoadmapRoute");

const applicationRoute = require("./routes/applicationRoute");

const dashboardRoute = require("./routes/dashboardRoute");

const connectDB = require("./config/db");

const { apiLimiter } = require("./middleware/rateLimitMiddleware");

connectDB();

const app = express();

app.use(cors());

app.use(helmet());

app.use(express.json({
  limit: "100kb",
}));

app.use(errorHandler);



app.use("/api", apiLimiter);

app.use("/api/user", userRoutes)

app.use("/api/users", authRoutes);

app.use("/api/resume", uploadRoute);

app.use("/api/resume/", deleteResumeRoute);

app.use("/api/resume", getRusumeRoute);

app.use("/api/ai", aiRoute);


app.use("/api/job-match", jobMatchRoute)

app.use("/api/interview", interviewEvaluateRoute);

app.use("/api/interview", interviewRoute);

app.use("/api/interview", interviewHistoryRoute);

app.use("/api/career-roadmap", careerRoadmapRoute);


app.use("/api/applications", applicationRoute);

app.use("/api/dashboard", dashboardRoute);

app.get("/", (req, res) => {
  res.send("Backend is running");

})

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`)
});


