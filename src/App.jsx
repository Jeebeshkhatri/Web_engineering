import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/homepage";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";
import TeacherDashboard from "./pages/teacherDashboard";
import Courses from "./pages/courses";
import Uploads from "./pages/uploads";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/uploads" element={<Uploads />} />
      </Routes>
    </BrowserRouter>
  );
}
