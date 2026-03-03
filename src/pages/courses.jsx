import Sidebar from "../components/sidebar";
import Card from "../components/card";
import { GraduationCap } from "lucide-react";

export default function Courses({ role = "student" }) {
  // Example courses
  const courses = [
    { title: "React Basics", instructor: "John Doe", progress: "40%" },
    { title: "Python Programming", instructor: "Jane Smith", progress: "70%" },
    { title: "Data Structures", instructor: "Alice Lee", progress: "25%" },
    { title: "Database Systems", instructor: "Robert Brown", progress: "90%" },
    { title: "Web Development", instructor: "Emily White", progress: "60%" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar role={role} />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">
          {role === "teacher" ? "Manage Courses" : "My Courses"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <Card
              key={idx}
              title={
                <div className="flex items-center gap-2">
                  <GraduationCap /> {course.title}
                </div>
              }
              description={`Instructor: ${course.instructor} • Progress: ${course.progress}`}
              className="bg-white text-gray-900 shadow-sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
