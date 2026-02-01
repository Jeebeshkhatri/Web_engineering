import Sidebar from "../components/sidebar";
import Card from "../components/card";
import { BookOpen, Clipboard, Users, Upload, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function TeacherDashboard() {
  const stats = [
    { title: "Courses Teaching", description: "3 active courses", color: "bg-blue-600", icon: <BookOpen /> },
    { title: "Assignments to Grade", description: "15 pending assignments", color: "bg-green-600", icon: <Clipboard /> },
    { title: "Students", description: "120 enrolled", color: "bg-purple-600", icon: <Users /> },
    { title: "Uploads", description: "5 new materials", color: "bg-orange-500", icon: <Upload />, route: "/uploads" },
  ];

  const courses = ["React Advanced", "Python for Data Science", "Database Systems"];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="teacher" />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Teacher Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) =>
            stat.route ? (
              <Link key={idx} to={stat.route}>
                <Card
                  title={<div className="flex items-center gap-2">{stat.icon} {stat.title}</div>}
                  description={stat.description}
                  className={`${stat.color} text-white cursor-pointer`}
                />
              </Link>
            ) : (
              <Card
                key={idx}
                title={<div className="flex items-center gap-2">{stat.icon} {stat.title}</div>}
                description={stat.description}
                className={`${stat.color} text-white`}
              />
            )
          )}
        </div>

        <h2 className="text-2xl font-semibold mb-4">Courses You Teach</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <Card
              key={idx}
              title={<div className="flex items-center gap-2"><BookOpen /> {course}</div>}
              description="Manage students and materials"
              className="bg-white text-gray-900 shadow-sm"
            />
          ))}

          <Link to="/add-course">
            <Card
              title={<div className="flex items-center gap-2"><PlusCircle /> Add New Course</div>}
              description="Create and manage a new course"
              className="bg-white text-gray-900 shadow-sm cursor-pointer hover:bg-gray-100"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
