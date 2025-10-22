// src/pages/AuthPage.js
import React, { useState } from "react";
import axios from "axios";
import Login from "../components/auth/Login";
import Signup from "../components/auth/Signup";
import ConstellationBackground from "../components/common/ConstellationBackground";
import Alert from "../components/common/Alert.js";

export default function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type = "info") => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 4000);
  };

  const handleLogin = async (email, password) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      if (res.data.success && res.data.user) {
        showAlert(res.data.message || "Login successful!", "success");
        // FIX: Pass the entire user object to update the app state correctly
        onLoginSuccess(res.data.user);
      } else {
        showAlert(res.data.message || "Invalid credentials!", "error");
      }
    } catch (err) {
      console.error(err);
      showAlert(
        err.response?.data?.message || "Login failed! Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (formData) => {
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );
      showAlert(res.data.message || "Registration successful!", "success");
      setIsLogin(true); // Switch to login screen after successful signup
    } catch (err) {
      console.error(err);
      showAlert(err.response?.data?.message || "Signup failed!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ConstellationBackground />

      <div className="relative z-10 w-full max-w-md bg-black/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 text-white">
        {isLogin ? (
          <Login
            onLogin={handleLogin}
            onLoginSuccess={onLoginSuccess} // FIX: Pass onLoginSuccess for Google Sign-In
            loading={loading}
            switchToSignup={() => setIsLogin(false)}
            showAlert={showAlert}
          />
        ) : (
          <Signup
            onSignup={handleSignup}
            loading={loading}
            switchToLogin={() => setIsLogin(true)}
            showAlert={showAlert}
          />
        )}
      </div>

      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}
    </div>
  );
}