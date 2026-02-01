import Sidebar from "../components/sidebar";
import Card from "../components/card";
import { BookOpen, Clipboard, Users, CheckCircle, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const stats = [
    { title: "Courses", description: "5 active courses", color: "bg-blue-600", icon: <BookOpen />, route: "/courses" },
    { title: "Assignments", description: "12 pending", color: "bg-green-600", icon: <Clipboard /> },
    { title: "Students", description: "120 enrolled", color: "bg-purple-600", icon: <Users /> },
    { title: "Completed", description: "50 graded", color: "bg-orange-500", icon: <CheckCircle /> },
  ];

  const courses = ["React Basics", "Python Programming", "Data Structures"];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="student" />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>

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

        <h2 className="text-2xl font-semibold mb-4">Current Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <Card
              key={idx}
              title={<div className="flex items-center gap-2"><GraduationCap /> {course}</div>}
              description="Progress tracking enabled"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
