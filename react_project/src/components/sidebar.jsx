import { Home, BookOpen, User, PlusCircle, Layers } from "lucide-react";

export default function Sidebar({ active, setActive, role = "student" }) {
  const menuItems = [
    { name: "Dashboard", icon: <Home /> },
    { name: "My Courses", icon: <BookOpen /> },
    ...(role === "teacher"
      ? [
        { name: "Add Course", icon: <PlusCircle /> },
        { name: "Manage Courses", icon: <Layers /> },
      ]
      : []),
    { name: "Profile", icon: <User /> },
  ];

  return (
    <div className="w-64 bg-blue-600 text-white flex flex-col min-h-screen shrink-0">
      <div className="text-2xl font-bold p-6 border-b border-blue-500">
        LMS {role === "teacher" ? "Teacher" : "Student"}
      </div>
      <div className="flex-1 flex flex-col mt-4">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`flex items-center gap-3 px-6 py-3 hover:bg-blue-500 transition-colors ${active === item.name ? "bg-blue-700" : ""
              }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

