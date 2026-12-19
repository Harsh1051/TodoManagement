import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaUsers, FaBell, FaShieldAlt, FaRocket, FaClock } from "react-icons/fa";
import { getAuthToken } from "../utils/api";

export default function HomePage(): React.JSX.Element {
  const token = getAuthToken();

  const features = [
    {
      title: "Smart Task Workflow",
      desc: "Create, organize, and transition tasks through Pending, In Progress, and Completed states in real-time.",
      icon: <FaCheckCircle className="text-indigo-600 text-2xl" />,
      tag: "Productivity",
      gradient: "from-indigo-500/10 to-blue-500/10",
    },
    {
      title: "Admin & Team Collaboration",
      desc: "Admins can onboard employees, broadcast announcements, and assign high-priority tasks in one click.",
      icon: <FaUsers className="text-purple-600 text-2xl" />,
      tag: "Collaboration",
      gradient: "from-purple-500/10 to-pink-500/10",
    },
    {
      title: "Automated Email Alerts",
      desc: "Instant Gmail notifications dispatched when new assignments arrive so no deadline is ever missed.",
      icon: <FaBell className="text-amber-600 text-2xl" />,
      tag: "Notifications",
      gradient: "from-amber-500/10 to-orange-500/10",
    },
    {
      title: "Enterprise Type Safety",
      desc: "Engineered end-to-end with TypeScript, TypeORM, and MySQL for guaranteed stability and zero data loss.",
      icon: <FaShieldAlt className="text-emerald-600 text-2xl" />,
      tag: "Security",
      gradient: "from-emerald-500/10 to-teal-500/10",
    },
  ];

  return (
    <div className="py-4 sm:py-10 flex flex-col items-center w-full">
      {/* Announcement Pill */}
      <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-[11px] sm:text-xs font-semibold mb-6 sm:mb-8 shadow-xs animate-fade-in hover:scale-105 transition-transform duration-200 cursor-default max-w-full text-center">
        <span className="flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping shrink-0" />
        <span>MyTodoList 2.0 is live with TypeORM & TypeScript</span>
      </div>

      {/* Hero Header */}
      <div className="text-center max-w-4xl mx-auto px-1 sm:px-4">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-5 sm:mb-6">
          Manage team tasks with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
            clarity, speed, and confidence.
          </span>
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10">
          The modern task management suite built for focused individuals and high-performing teams. Assign tasks, track progress in real-time, and automate team notifications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          {token ? (
            <Link
              to="/dashboard"
              className="group flex items-center justify-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 w-full sm:w-auto"
            >
              <span>Go to My Dashboard</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <>
              <Link
                to="/signup"
                className="group flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 w-full sm:w-auto justify-center"
              >
                <span>Get Started Free</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm rounded-2xl border border-slate-200/90 dark:border-slate-700 shadow-xs hover:border-slate-300 transition-all duration-200 w-full sm:w-auto justify-center text-center"
              >
                Sign In to Workspace
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Interactive Mock Dashboard Preview */}
      <div className="w-full max-w-6xl px-0 sm:px-4 mb-14 sm:mb-20 animate-fade-in">
        <div className="relative rounded-3xl p-1.5 sm:p-3 bg-gradient-to-b from-indigo-500/20 via-purple-500/10 to-transparent border border-indigo-200/50 dark:border-indigo-800/50 shadow-2xl">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-inner">
            {/* Mock Header Bar */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 flex-wrap gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold text-slate-400 ml-2">
                  MyTodoList Dashboard Preview
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-1 rounded-full font-bold">
                  ● Realtime Sync Active
                </span>
              </div>
            </div>

            {/* Mock Task Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full">
                    In Progress
                  </span>
                  <span className="text-[10px] text-slate-400">Due Today</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Database Migration to TypeORM
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Refactor schema to TypeORM models, update repositories, and verify connection pooling.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                    Completed
                  </span>
                  <span className="text-[10px] text-slate-400">Verified</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Company Multi-Tenancy
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Each company signup receives an isolated workspace to manage their team and tasks.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-full">
                    Pending
                  </span>
                  <span className="text-[10px] text-slate-400">Broadcast Alert</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Team Architecture Sync
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Quarterly sprint retrospective meeting on video conference room A.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Bento Grid */}
      <div className="max-w-6xl mx-auto px-0 sm:px-4 w-full">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Features & Capabilities
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Everything your team needs to stay in sync
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group`}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                {item.icon}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {item.tag}
              </span>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="max-w-5xl mx-auto px-0 sm:px-4 w-full mt-14 sm:mt-20">
        <div className="relative rounded-3xl p-6 sm:p-12 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white shadow-xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="relative z-10 max-w-lg text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Ready to organize your tasks?
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Create your account in seconds. Assign tasks, track progress, and experience modern productivity today.
            </p>
          </div>
          <div className="relative z-10 flex-shrink-0 w-full md:w-auto">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center space-x-2 w-full md:w-auto px-8 py-3.5 bg-white text-indigo-700 hover:bg-slate-100 font-extrabold text-sm rounded-2xl shadow-lg transition-all hover:scale-105 duration-200"
            >
              <span>Create Free Account</span>
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
