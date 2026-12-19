import React from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import AdminAddTodo, { AdminTodoPayload } from "./AdminAddTodo";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "../utils/api";

export default function AdminAddTodoPage(): React.JSX.Element {
  const navigate = useNavigate();

  const handleAdd = async (payload: AdminTodoPayload): Promise<boolean> => {
    try {
      const token = getAuthToken();
      if (!token) {
        toast.error("You must be logged in as admin");
        navigate("/login");
        return false;
      }

      const res = await fetch(`${API_BASE_URL}/admin/add`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Broadcast alert dispatched with email notifications!");
        setTimeout(() => navigate("/admin"), 700);
        return true;
      } else {
        toast.error(data.error || "Failed to create alert");
        return false;
      }
    } catch (err) {
      console.error("Submit error:", err);
      toast.error("Network error while submitting alert");
      return false;
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-4 sm:py-6">
      <Link
        to="/admin"
        className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-6 transition"
      >
        <FaArrowLeft />
        <span>Back to Admin Console</span>
      </Link>

      <div className="text-center mb-6 sm:mb-8">
        <span className="text-[11px] font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 px-3 py-1 rounded-full">
          📢 Task Broadcast & Assignment
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
          Broadcast Task Alert
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
          Send a broadcast notification to all team members or assign a task to a specific employee with real-time email dispatch.
        </p>
      </div>

      <AdminAddTodo onSubmit={handleAdd} />
    </div>
  );
}
