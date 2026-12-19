import React, { useEffect, useState, useCallback, useMemo } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaSearch, FaPlus, FaCheckCircle, FaSpinner, FaClock, FaTasks, FaBuilding } from "react-icons/fa";
import AddTodo from "./AddTodo";
import Todos from "./Todos";
import { API_BASE_URL, getAuthHeaders, getAuthToken, removeAuthToken } from "../utils/api";
import { Todo, DecodedToken, User } from "../types";

export default function Dashboard(): React.JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [user, setUser] = useState<User & { companyName?: string }>({ id: "", name: "", role: "" });
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const navigate = useNavigate();

  const fetchTodos = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/todos`, {
        headers: getAuthHeaders(),
      });

      if (res.status === 401 || res.status === 403) {
        removeAuthToken();
        navigate("/login");
        return;
      }

      const data = await res.json();
      if (res.ok) {
        setTodos(Array.isArray(data) ? data : []);
      } else {
        toast.error(data.error || "Failed to fetch todos");
      }
    } catch (err) {
      console.error("Failed to fetch todos:", err);
      toast.error("Network error while fetching tasks");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const decoded = jwtDecode<DecodedToken>(token);
      setUser({
        id: decoded.id,
        name: decoded.firstName || "User",
        email: decoded.email,
        role: decoded.role || "user",
        companyName: decoded.companyName || "",
      });
      fetchTodos();
    } catch (error) {
      console.error("Token decode failed:", error);
      removeAuthToken();
      navigate("/login");
    }
  }, [navigate, fetchTodos]);

  const addTodo = async (title: string, description: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE_URL}/todos/add`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ title, description }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Task created successfully!");
        fetchTodos();
        return true;
      } else {
        toast.error(data.error || "Failed to add todo");
        return false;
      }
    } catch (err) {
      toast.error("Server error while adding todo");
      return false;
    }
  };

  const deleteTodo = async (todo: Todo) => {
    try {
      const res = await fetch(`${API_BASE_URL}/todos/delete/${todo.id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      if (res.ok) {
        setTodos((prev) => prev.filter((t) => t.id !== todo.id));
        toast.success("Task deleted successfully");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to delete task");
      }
    } catch (err) {
      toast.error("Error deleting task");
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/todos/update/${id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setTodos((prev) =>
          prev.map((todo) => (todo.id === id ? { ...todo, status } : todo))
        );
        toast.info(`Status changed to ${status}`);
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to update status");
      }
    } catch (err) {
      toast.error("Error updating status");
    }
  };

  // Filtered todos based on search query and status filter
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch =
        todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        todo.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || todo.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [todos, searchQuery, statusFilter]);

  const completedCount = todos.filter((t) => t.status === "Completed").length;
  const inProgressCount = todos.filter((t) => t.status === "In Progress").length;
  const pendingCount = todos.filter((t) => t.status === "Pending").length;
  const completionPercentage =
    todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="w-full">
      {/* Personalized Header Hero */}
      <div className="relative rounded-3xl p-5 sm:p-8 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white shadow-xl shadow-indigo-500/10 mb-6 sm:mb-8 overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute top-0 right-0 w-56 sm:w-80 h-56 sm:h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <div className="inline-flex items-center space-x-1.5 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
                <span>{user.role === "admin" ? "👑 Admin Workspace" : "👤 Employee Workspace"}</span>
              </div>
              {user.companyName && (
                <div className="inline-flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-200 max-w-full">
                  <FaBuilding size={11} className="shrink-0" />
                  <span className="truncate">{user.companyName}</span>
                </div>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight break-words">
              Welcome back, {user.name}!
            </h1>
            <p className="text-white/80 text-xs sm:text-sm mt-1 max-w-md">
              You have completed {completedCount} of {todos.length} total tasks ({completionPercentage}% done).
            </p>

            {/* Progress Bar */}
            <div className="w-full max-w-xs mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-center min-w-0 sm:min-w-[76px]">
              <span className="text-xl sm:text-2xl font-black block">{todos.length}</span>
              <span className="text-[10px] text-white/80 uppercase font-bold tracking-wider">Total</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-center min-w-0 sm:min-w-[76px]">
              <span className="text-xl sm:text-2xl font-black block text-amber-300">{inProgressCount}</span>
              <span className="text-[10px] text-white/80 uppercase font-bold tracking-wider">Active</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-center min-w-0 sm:min-w-[76px]">
              <span className="text-xl sm:text-2xl font-black block text-emerald-300">{completedCount}</span>
              <span className="text-[10px] text-white/80 uppercase font-bold tracking-wider">Done</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar: Search, Filters, and Add Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        {/* Search Input */}
        <div className="relative w-full sm:flex-1 sm:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />
          <input
            type="text"
            placeholder="Search tasks by title or details..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 text-slate-900 dark:text-white rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-xs transition"
          />
        </div>

        {/* Add Todo Button */}
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-sm font-bold rounded-2xl shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
        >
          <FaPlus size={12} />
          <span>New Task</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
        {[
          { label: "All Tasks", value: "All", count: todos.length },
          { label: "Pending", value: "Pending", count: pendingCount },
          { label: "In Progress", value: "In Progress", count: inProgressCount },
          { label: "Completed", value: "Completed", count: completedCount },
        ].map((tab) => {
          const isActive = statusFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setStatusFilter(tab.value)}
              className={`shrink-0 flex items-center space-x-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                isActive
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/60"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Task Creation Modal */}
      <AddTodo
        onAddTodo={addTodo}
        showModal={showModal}
        setShowModal={setShowModal}
      />

      {/* Tasks List */}
      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mb-3" />
          <p className="text-sm font-semibold">Loading your workspace...</p>
        </div>
      ) : (
        <Todos
          todos={filteredTodos}
          onDelete={deleteTodo}
          onStatusChange={handleStatusChange}
          setAnyDeleteModalOpen={setShowModal}
          userRole={user.role}
          currentUserId={user.id}
        />
      )}
    </div>
  );
}
