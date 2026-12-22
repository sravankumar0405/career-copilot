import "./App.css";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import ResumeUpload from "./pages/ResumeUpload";
import MyResumes from "./pages/MyResumes";
import ResumeDetails from "./pages/ResumeDetails";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import JobMatch from "./pages/JobMatch";
import MockInterview from "./pages/MockInterview";
import InterviewSession from "./pages/interviewSession";
import InterviewHistory from "./pages/InterviewHistory";
import CareerRoadmap from "./pages/CareerRoadmap";
import ApplicationTracker from "./pages/ApplicationTracker";
import Layout from "./components/Layout/Layout";
import Profile from "./pages/Profile";


function App() {
  return (

    <>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route element={<Layout />}>

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/upload-resume"
            element={
              <ProtectedRoute>
                <ResumeUpload />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-resumes"
            element={
              <ProtectedRoute>
                <MyResumes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resume/:id"
            element={
              <ProtectedRoute>
                <ResumeDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resume-analysis/:id"
            element={
              <ProtectedRoute>
                <ResumeAnalysis />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobMatch/:id"
            element={
              <ProtectedRoute>
                <JobMatch />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mock-interview/:id"
            element={
              <ProtectedRoute>
                <MockInterview />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interview-session/:id"
            element={
              <ProtectedRoute>
                <InterviewSession />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interview-history/:id"
            element={
              <ProtectedRoute>
                <InterviewHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/career-roadmap/:id"
            element={
              <ProtectedRoute>
                <CareerRoadmap />
              </ProtectedRoute>
            }
          />


          <Route
            path="/applications"
            element={
              <ProtectedRoute>
                <ApplicationTracker />
              </ProtectedRoute>
            }
          />
        </Route>

      </Routes>

      {/* Your Routes */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />

    </>
  );
}

export default App;
