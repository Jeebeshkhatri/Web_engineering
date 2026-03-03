import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User, Users, Eye, EyeOff } from "lucide-react";
import kuBg from "../assets/ku.jpg";
import logo from "../assets/logo.png";
import appleLogo from "../assets/apple.png";
import googleLogo from "../assets/google.svg";
import { users } from "../data/users"; // Adjust path if needed

export default function Homepage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");

  // Show/hide passwords
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);

  // Form values
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [signupRole, setSignupRole] = useState("");

  // Errors
  const [loginError, setLoginError] = useState("");
  const [signupError, setSignupError] = useState("");

  // Login validation
  const handleLogin = () => {
    if (!loginEmail.includes("@")) {
      setLoginError("Email must include @");
      return;
    }
    if (loginPassword.length < 8) {
      setLoginError("Password must be at least 8 characters");
      return;
    }

    const foundUser = users.find(
      (user) => user.email === loginEmail && user.password === loginPassword
    );

    if (!foundUser) {
      setLoginError("Invalid email or password");
      return;
    }

    setLoginError("");

    // Role-based navigation
    if (foundUser.role === "Student") {
      navigate("/dashboard");
    } else if (foundUser.role === "Teacher") {
      navigate("/teacher-dashboard");
    }
  };

  // Signup validation
  const handleSignup = () => {
    if (!signupEmail.includes("@")) {
      setSignupError("Email must include @");
      return;
    }
    if (signupPassword.length < 8) {
      setSignupError("Password must be at least 8 characters");
      return;
    }
    if (signupPassword !== signupConfirmPassword) {
      setSignupError("Passwords do not match");
      return;
    }
    if (!signupRole) {
      setSignupError("Please select a role");
      return;
    }
    setSignupError("");
    alert("Signup successful! You can now log in."); // temporary, no storage yet
    setActiveTab("login");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Card */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">
          
          {/* Logo + Name */}
          <div className="flex items-center justify-center mb-6 relative">
            <img
              src={logo}
              alt="Kathmandu University"
              className="h-16 absolute left-0"
            />
            <span className="text-2xl font-bold text-blue-600 mx-auto">KU-LMS</span>
          </div>

          {/* Tabs */}
          <div className="flex mb-6 bg-gray-100 rounded-xl overflow-hidden">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-2 text-center font-semibold transition ${
                activeTab === "login" ? "bg-blue-600 text-white" : "text-gray-600"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-2 text-center font-semibold transition ${
                activeTab === "signup" ? "bg-blue-600 text-white" : "text-gray-600"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Signup Full Name */}
            {activeTab === "signup" && (
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="Email ID"
                value={activeTab === "login" ? loginEmail : signupEmail}
                onChange={(e) => {
                  activeTab === "login"
                    ? setLoginEmail(e.target.value)
                    : setSignupEmail(e.target.value);
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" />
              <input
                type={
                  activeTab === "login"
                    ? showLoginPassword
                      ? "text"
                      : "password"
                    : showSignupPassword
                    ? "text"
                    : "password"
                }
                placeholder="Password"
                value={activeTab === "login" ? loginPassword : signupPassword}
                onChange={(e) => {
                  activeTab === "login"
                    ? setLoginPassword(e.target.value)
                    : setSignupPassword(e.target.value);
                }}
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400"
                onClick={() => {
                  activeTab === "login"
                    ? setShowLoginPassword(!showLoginPassword)
                    : setShowSignupPassword(!showSignupPassword);
                }}
              >
                {activeTab === "login"
                  ? showLoginPassword
                    ? <EyeOff size={20} />
                    : <Eye size={20} />
                  : showSignupPassword
                  ? <EyeOff size={20} />
                  : <Eye size={20} />}
              </button>
            </div>

            {/* Confirm Password */}
            {activeTab === "signup" && (
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type={showSignupConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={signupConfirmPassword}
                  onChange={(e) => setSignupConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-gray-400"
                  onClick={() =>
                    setShowSignupConfirmPassword(!showSignupConfirmPassword)
                  }
                >
                  {showSignupConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            )}

            {/* Role selection */}
            {activeTab === "signup" && (
              <div className="flex items-center gap-3 border rounded-lg px-3 py-2">
                <Users className="text-gray-400" />
                <select
                  className="w-full outline-none"
                  value={signupRole}
                  onChange={(e) => setSignupRole(e.target.value)}
                >
                  <option value="">Select role</option>
                  <option value="Student">Student</option>
                  <option value="Teacher">Teacher</option>
                </select>
              </div>
            )}

            {/* Error messages */}
            {activeTab === "login" && loginError && (
              <p className="text-red-500 text-sm">{loginError}</p>
            )}
            {activeTab === "signup" && signupError && (
              <p className="text-red-500 text-sm">{signupError}</p>
            )}
          </div>

          {/* Extra login options */}
          {activeTab === "login" && (
            <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
              <label><input type="checkbox" className="mr-1"/> Remember me</label>
              <button className="text-blue-600 hover:underline">Forgot Password?</button>
            </div>
          )}

          {/* Submit button */}
          <button
            onClick={activeTab === "login" ? handleLogin : handleSignup}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
          >
            {activeTab === "login" ? "Log In" : "Sign Up"}
          </button>

          {/* OR separator */}
          <div className="flex items-center my-6 text-gray-400">
            <hr className="flex-1" />
            <span className="px-3 text-sm">OR</span>
            <hr className="flex-1" />
          </div>

          {/* Social buttons */}
          <div className="flex flex-col gap-3">
            <button className="w-full bg-black text-white py-2 rounded-xl flex items-center justify-center gap-2 hover:opacity-90">
              <img src={appleLogo} alt="Apple" className="h-5 w-5" />
              Log in with Apple
            </button>
            <button className="w-full border border-gray-300 rounded-xl py-2 flex items-center justify-center gap-2 hover:bg-gray-100">
              <img src={googleLogo} alt="Google" className="h-5 w-5" />
              Log in with Google
            </button>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div
        className="flex-1 relative hidden md:flex items-end justify-start bg-cover bg-center"
        style={{ backgroundImage: `url(${kuBg})` }}
      >
        {/* 80% visible overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 p-10 text-black max-w-md">
          <p className="text-lg italic mb-4 text-white">
            "Kathmandu University LMS has transformed my learning experience. Each module is clear, interactive, and insightful."
          </p>

         <div className="absolute bottom-6 text-white text-sm">
  © {new Date().getFullYear()} Kathmandu University. All rights reserved.
</div>

        </div>
      </div>
    </div>
  );
}
