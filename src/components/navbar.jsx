import { Bell } from "lucide-react";

export default function Navbar({ userName = "User" }) {
  return (
    <div className="w-full bg-white shadow-md flex items-center justify-between px-6 py-3">
      <h1 className="text-xl font-bold">LMS Dashboard</h1>
      <div className="flex items-center gap-4">
        <Bell className="text-gray-600 cursor-pointer" />
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
            {userName[0]}
          </div>
          <span>{userName}</span>
        </div>
      </div>
    </div>
  );
}
