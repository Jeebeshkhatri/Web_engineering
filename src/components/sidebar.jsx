import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Upload, User, Settings } from "lucide-react";

export default function Sidebar({ role = "student" }) {
  const location = useLocation();

  const studentLinks = [
    { text: "Dashboard", route: "/dashboard", icon: <Home /> },
    { text: "My Courses", route: "/courses", icon: <BookOpen /> },
    { text: "Profile", route: "/profile", icon: <User /> },
  ];

  const teacherLinks = [
    { text: "Dashboard", route: "/teacher-dashboard", icon: <Home /> },
    { text: "Manage Courses", route: "/courses", icon: <Settings /> },
    { text: "Manage Uploads", route: "/uploads", icon: <Upload /> },
    { text: "Profile", route: "/profile", icon: <User /> },
  ];

  const links = role === "teacher" ? teacherLinks : studentLinks;

  return (
    <div className="w-64 h-screen bg-blue-600 text-white shadow-lg flex flex-col p-4">
      <h1 className="text-xl font-bold mb-6">My LMS</h1>

      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.text}
            to={link.route}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === link.route
                ? "bg-blue-800"
                : "hover:bg-blue-500/50"
            }`}
          >
            {link.icon}
            <span>{link.text}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
