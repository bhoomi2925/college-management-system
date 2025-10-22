// src/components/auth/Signup.js
import React, { useState } from "react";
import { User, Mail, Lock, Phone, MapPin, Shield, Eye, EyeOff } from "lucide-react";

export default function Signup({ onSignup, loading, switchToLogin, showAlert }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    answer: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.includes("@")) {
      showAlert?.("Please enter a valid email!", "error");
      return;
    }
    if (formData.password.length < 6) {
      showAlert?.("Password must be at least 6 characters!", "error");
      return;
    }
    onSignup(formData);
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600">Create Account</h1>
        <p className="text-gray-400 text-sm">Join and start learning with us</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* All inputs updated for dark theme */}
        <div className="relative">
          <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange}
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange}
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={formData.password} onChange={handleChange}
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
        <div className="relative">
          <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange}
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange}
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
        </div>
        <div className="relative">
          <Shield className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text" name="answer" placeholder="Security Answer (e.g., favorite color)" value={formData.answer} onChange={handleChange}
            className="w-full border border-gray-600 bg-gray-700/50 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-gray-400"
            required
          />
        </div>

        <button
          type="submit" disabled={loading}
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>

      <div className="text-center mt-4 text-sm">
        <span className="text-gray-400">Already have an account? </span>
        <button onClick={switchToLogin} className="text-indigo-500 font-semibold hover:underline">
          Sign In
        </button>
      </div>
    </div>
  );
}