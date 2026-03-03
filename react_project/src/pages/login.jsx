import { Mail, Lock, Users } from "lucide-react";
import Input from "../components/input";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");

  const handleLogin = () => {
    // Simulated login redirection based on role
    if (role === "teacher") {
      navigate("/teacher-dashboard");
    } else {
      navigate("/student-dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 to-blue-500 p-4">
      <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-blue-900">Sign In</h1>

        <div className="space-y-5">
          <Input icon={<Mail className="w-5 h-5 text-blue-400" />} placeholder="Email Address" />
          <Input icon={<Lock className="w-5 h-5 text-blue-400" />} type="password" placeholder="Password" />

          <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
            <Users size={20} className="text-blue-400" />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-700 font-medium"
            >
              <option value="student">Login as Student</option>
              <option value="teacher">Login as Teacher</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleLogin}
          className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          Login
        </button>


        <p className="text-sm text-center mt-4">
          Don’t have an account?
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
