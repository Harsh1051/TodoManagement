import React from "react";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaBuilding,
  FaShieldAlt,
  FaGlobe,
} from "react-icons/fa";

export default function Footer(): React.JSX.Element {
  return (
    <footer className="mt-auto w-full bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-12 pb-8">
        {/* Main Multi-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Column 1: Brand & Status */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-black text-sm shadow-sm shadow-indigo-500/20">
                ✓
              </div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                MyTodoList
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Modern multi-tenant task and team management platform for
              high-velocity teams and growing organizations.
            </p>

            <div className="inline-flex items-center space-x-2 text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Column 2: Workspace Features */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Product & Tasks
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  Task Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  Status Tracking (Pending, Active, Done)
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/add-alert"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  Broadcast Task Alerts
                </Link>
              </li>
              <li>
                <span className="text-slate-400 dark:text-slate-600">
                  Automated Email Notifications
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Team Management */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Workspace & Team
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link
                  to="/admin"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  Admin Console
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  Employee Onboarding
                </Link>
              </li>
              <li>
                <span className="text-slate-400 dark:text-slate-600">
                  Company Multi-Tenancy
                </span>
              </li>
              <li>
                <span className="text-slate-400 dark:text-slate-600">
                  Role-Based Access Guard
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Architecture */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Architecture & Stack
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link
                  to="/about"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  TypeScript 5.7 & TypeORM
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  MySQL 8.0 Relational DB
                </Link>
              </li>
              <li>
                <span className="text-slate-400 dark:text-slate-600">
                  React 19 & Vite 6
                </span>
              </li>
              <li>
                <span className="text-slate-400 dark:text-slate-600">
                  Tailwind CSS 4.0
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-xs text-slate-400 dark:text-slate-500 gap-3">
          <p>
            &copy; {new Date().getFullYear()} MyTodoList Workspace Inc. All
            rights reserved.
          </p>

          <div className="flex items-center space-x-4 text-slate-400 dark:text-slate-500">
            <a
              href="https://github.com/Harsh1051"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              aria-label="GitHub"
            >
              <FaGithub size={15} />
            </a>

            <a
              href="https://harsh-portfolioin.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              aria-label="Portfolio"
            >
              <FaGlobe size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/harshvardhandwivedi/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
