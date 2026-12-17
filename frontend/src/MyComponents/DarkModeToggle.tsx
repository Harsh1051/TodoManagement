import React, { useEffect, useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

export default function DarkModeToggle(): React.JSX.Element {
  const [dark, setDark] = useState<boolean>(() => {
    return (
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((prev) => !prev)}
      className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-slate-300/80 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 hover:text-indigo-600 dark:hover:text-amber-200 shadow-xs hover:shadow transition-all duration-200 cursor-pointer p-0"
      title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label="Toggle theme mode"
    >
      {dark ? (
        <FaSun className="text-base transition-transform duration-300 rotate-0 hover:rotate-45 text-amber-400" />
      ) : (
        <FaMoon className="text-sm transition-transform duration-300 -rotate-12 hover:rotate-0 text-slate-700" />
      )}
    </button>
  );
}
