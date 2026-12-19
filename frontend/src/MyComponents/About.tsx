import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaBolt, FaUsers, FaDatabase, FaCode, FaCheck } from "react-icons/fa";

export default function About(): React.JSX.Element {
  const stack = [
    { name: "TypeScript 5.7", desc: "Strict end-to-end type safety", icon: "TS" },
    { name: "TypeORM 0.3", desc: "Object-relational mapping & entities", icon: "ORM" },
    { name: "MySQL 8.0", desc: "Relational transactional database", icon: "SQL" },
    { name: "React 19 + Vite 6", desc: "High performance frontend UI", icon: "⚛" },
    { name: "Tailwind CSS 4", desc: "Modern styling & responsive design", icon: "🎨" },
    { name: "JWT + Bcrypt", desc: "Secure token auth & salted hashing", icon: "🔒" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-[11px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full">
          About MyTodoList Workspace
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
          Built for modern workflows & team accountability
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          MyTodoList is engineered to bridge individual task tracking with enterprise team management, combining high-speed execution with robust role-based security.
        </p>
      </div>

      {/* 3 Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl mb-4 font-bold">
            <FaBolt />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">High Speed & Real-time</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Zero bloat, instant filtering, and responsive state transitions ensure you stay in your productivity flow without interruptions.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xl mb-4 font-bold">
            <FaUsers />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Team & Employee Controls</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Role-based segregation allows administrators to onboard staff, monitor tasks, and dispatch priority alerts seamlessly.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl mb-4 font-bold">
            <FaShieldAlt />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Enterprise Architecture</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Built on strict TypeScript and TypeORM ORM, backed by relational MySQL schemas and salted cryptographic hashing.
          </p>
        </div>
      </div>

      {/* Technology Stack Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-10 shadow-xs mb-12 sm:mb-16">
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Technology Stack</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Modern, maintainable, and standards-compliant engineering
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {stack.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-200 dark:hover:border-indigo-500/50 hover:shadow-xs transition group"
            >
              <div className="text-xs font-black text-indigo-600 dark:text-indigo-400 mb-1 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-0.5">{item.name}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="text-center">
        <Link
          to="/dashboard"
          className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 hover:-translate-y-0.5 transition-all"
        >
          <span>Launch Your Workspace &rarr;</span>
        </Link>
      </div>
    </div>
  );
}
