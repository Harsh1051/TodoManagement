import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./MyComponents/Header";
import About from "./MyComponents/About";
import LoginPage from "./MyComponents/LoginPage";
import SignUpPage from "./MyComponents/SignUpPage";
import HomePage from "./MyComponents/HomePage";
import Dashboard from "./MyComponents/DashboardPage";
import Footer from "./MyComponents/Footer";
import AdminDashboard from "./MyComponents/AdminDashboard";
import AdminAddTodoPage from "./MyComponents/AdminAddTodoPage";
import { getAuthToken } from "./utils/api";

function App(): React.JSX.Element {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => !!getAuthToken());

  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!getAuthToken());
    };

    window.addEventListener("auth-changed", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      window.removeEventListener("auth-changed", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />

      {/* Subtle Ambient Background Gradients isolated in a non-scrollable overlay */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="glow-orb w-[500px] h-[500px] bg-indigo-300/20 -top-40 -left-40" />
        <div className="glow-orb w-[600px] h-[600px] bg-purple-300/15 top-1/3 -right-60" />
        <div className="glow-orb w-[450px] h-[450px] bg-blue-300/15 -bottom-20 left-1/4" />
      </div>

      <div className="flex flex-col min-h-screen bg-slate-50/60 dark:bg-slate-950/90 text-slate-800 dark:text-slate-100 transition-colors duration-200">
        <Header title="MyTodoList" isLoggedIn={isLoggedIn} />

        <main className="flex-grow flex flex-col px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1750px] mx-auto py-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/add-alert" element={<AdminAddTodoPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
