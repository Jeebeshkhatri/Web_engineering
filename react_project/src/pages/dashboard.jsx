import { useState } from "react";
import Sidebar from "../components/sidebar";

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="min-h-screen flex bg-blue-50">
      <Sidebar active={active} setActive={setActive} />

      {/* Main content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">{active}</h1>
        {active === "Dashboard" && <p>Welcome to your dashboard!</p>}
        {active === "My Courses" && <p>Here are your courses.</p>}
        {active === "Profile" && <p>Update your profile here.</p>}
      </div>
    </div>
  );
}
