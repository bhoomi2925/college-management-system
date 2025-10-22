// src/components/auth/Login.js
import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from "../../firebase";
import { signInWithPopup } from "firebase/auth";

export default function Login({
  onLogin,
  onLoginSuccess, // Added prop
  loading,
  switchToSignup,
  showAlert,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      showAlert?.("Please enter a valid email!", "error");
      return;
    }
    onLogin(email, password);
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Create a normalized user object for the app
      const appUser = {
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      };

      showAlert?.(`Logged in as ${appUser.name || appUser.email}`, "success");
      // FIX: Call the main login success handler to update the app state
      onLoginSuccess(appUser);
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      showAlert?.("Google Sign-In failed. Try again.", "error");
    }
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600">Welcome Back</h1>
        <p className="text-gray-400 text-sm">Login to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            // UI: Dark-themed input
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
        </div>

        {/* Password */}
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // UI: Dark-themed input
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-10 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
          <div
            className="absolute right-3 top-3 cursor-pointer text-gray-500"
            onMouseDown={() => setShowPassword(true)}
            onMouseUp={() => setShowPassword(false)}
            onMouseLeave={() => setShowPassword(false)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </div>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* Google Sign-In */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          // UI: Restyled button as requested
          className="w-full flex items-center justify-center gap-2 py-2 mt-2 border border-gray-400 rounded-lg hover:bg-white/10 transition text-white font-medium"
        >
          <FcGoogle size={22} />
          <span>Sign in with Google</span>
        </button>
      </form>

      <div className="text-center mt-4 text-sm">
        <span className="text-gray-400">Don’t have an account? </span>
        <button
          onClick={switchToSignup}
          className="text-indigo-500 font-semibold hover:underline"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}