import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaCheckCircle, FaSignOutAlt, FaShieldAlt, FaBuilding } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";
import { getAuthToken, removeAuthToken } from "../utils/api";
import { DecodedToken } from "../types";
import DarkModeToggle from "./DarkModeToggle";

interface HeaderProps {
  title?: string;
  isLoggedIn: boolean;
}

export default function Header({
  title = "MyTodoList",
  isLoggedIn,
}: HeaderProps): React.JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const loadUser = () => {
      const token = getAuthToken();
      if (token) {
        try {
          const decoded = jwtDecode<DecodedToken>(token);
          setUserName(decoded.firstName || "");
          setUserEmail(decoded.email || "");
          setUserRole(decoded.role || "");
          setCompanyName(decoded.companyName || "");
        } catch (e) {
          console.error("Invalid token:", e);
          removeAuthToken();
          setUserName("");
          setUserEmail("");
          setUserRole("");
          setCompanyName("");
        }
      } else {
        setUserName("");
        setUserEmail("");
        setUserRole("");
        setCompanyName("");
      }
    };

    loadUser();
    window.addEventListener("auth-changed", loadUser);
    window.addEventListener("storage", loadUser);
    return () => {
      window.removeEventListener("auth-changed", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, [isLoggedIn]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        !target.closest(".profile-dropdown") &&
        !target.closest(".profile-icon")
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [menuOpen]);

  const handleLogout = () => {
    removeAuthToken();
    setShowDropdown(false);
    setMenuOpen(false);
    navigate("/login");
  };

  const navLinks = isLoggedIn
    ? [
        { path: "/dashboard", label: "My Tasks" },
        ...(userRole === "admin"
          ? [{ path: "/admin", label: "Admin Console" }]
          : []),
      ]
    : [
        { path: "/home", label: "Overview" },
        { path: "/about", label: "About" },
      ];

  const brandLink = isLoggedIn ? "/dashboard" : "/";

  return (
    <>
      <header className="sticky top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/85 dark:bg-slate-900/85 border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors duration-200">
        <div className="w-full max-w-[1750px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-12 h-16">
          {/* Brand Logo & Company Title */}
          <div className="flex items-center space-x-3">
            <Link
              to={brandLink}
              className="group flex items-center space-x-2.5 no-underline transition"
              onClick={() => setMenuOpen(false)}
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 group-hover:shadow-indigo-500/35 transition-all duration-300">
                <span className="text-white font-black text-base">✓</span>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors leading-none">
                  {title}
                </span>
                <span className="text-[10px] font-bold tracking-wider text-indigo-600 dark:text-indigo-400 mt-0.5 truncate max-w-[115px] sm:max-w-[180px]">
                  {companyName ? `🏢 ${companyName}` : "Workspace"}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map(({ path, label }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/50 shadow-xs"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Area with Dark Mode Toggle */}
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            {/* Dark Mode Toggle Button */}
            <DarkModeToggle />

            {isLoggedIn ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDropdown((prev) => !prev)}
                  className="flex items-center space-x-2 p-1 pl-2 rounded-full border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-500 hover:shadow-xs bg-white dark:bg-slate-800 transition-all profile-icon cursor-pointer"
                  aria-label="User profile menu"
                >
                  <div className="relative">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs uppercase shadow-xs">
                      {userName ? userName.charAt(0) : "U"}
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 border border-white dark:border-slate-800 rounded-full" />
                  </div>
                  <div className="hidden sm:flex flex-col text-left pr-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                      {userName}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium capitalize">
                      {userRole === "admin" ? "Admin" : "Employee"}
                    </span>
                  </div>
                </button>

                {/* Profile Dropdown */}
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-60 sm:w-64 max-w-[calc(100vw-2rem)] glass-dropdown rounded-2xl p-2.5 z-50 profile-dropdown text-left animate-slide-down dark:bg-slate-900/95 dark:border-slate-800 text-slate-800 dark:text-slate-100">
                    <div className="p-3 bg-slate-50/90 dark:bg-slate-800/80 rounded-xl mb-2 border border-slate-100 dark:border-slate-700/60">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {userName}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            userRole === "admin"
                              ? "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300"
                              : "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                          }`}
                        >
                          {userRole === "admin" ? "👑 Admin" : "👤 Employee"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{userEmail}</p>
                      {companyName && (
                        <div className="flex items-center space-x-1 mt-1 text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                          <FaBuilding size={10} />
                          <span className="truncate">{companyName}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <Link
                        to="/dashboard"
                        onClick={() => setShowDropdown(false)}
                        className="flex items-center space-x-2.5 w-full px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                      >
                        <FaCheckCircle className="text-indigo-500" />
                        <span>My Tasks</span>
                      </Link>

                      {userRole === "admin" && (
                        <Link
                          to="/admin"
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center space-x-2.5 w-full px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                        >
                          <FaShieldAlt className="text-purple-500" />
                          <span>Admin Console</span>
                        </Link>
                      )}

                      <hr className="my-1 border-slate-100 dark:border-slate-800" />

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex items-center space-x-2.5 w-full px-3 py-2 text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition cursor-pointer"
                      >
                        <FaSignOutAlt />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-1.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="md:hidden p-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative h-full w-[80%] max-w-xs bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col justify-between p-6 animate-slide-down text-slate-800 dark:text-slate-100">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                <Link
                  to={brandLink}
                  className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                    ✓
                  </div>
                  <span>{title}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  ✕
                </button>
              </div>

              {companyName && (
                <div className="mt-3 p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-700 dark:text-indigo-300 font-bold flex items-center space-x-2">
                  <FaBuilding size={12} />
                  <span>{companyName}</span>
                </div>
              )}

              <div className="flex flex-col space-y-1 mt-5">
                {navLinks.map(({ path, label }) => {
                  const isActive = location.pathname === path;
                  return (
                    <Link
                      key={path}
                      to={path}
                      onClick={() => setMenuOpen(false)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {isLoggedIn ? (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="mb-3 px-2">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{userName}</p>
                  <p className="text-[11px] text-slate-400 truncate">{userEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center w-full py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center w-full py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
