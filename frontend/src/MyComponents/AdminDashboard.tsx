import React, { useEffect, useState, useCallback } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaTrash, FaUserPlus, FaUsers, FaTasks, FaBuilding } from "react-icons/fa";
import { API_BASE_URL, getAuthHeaders, getAuthToken, removeAuthToken } from "../utils/api";
import { Todo, DecodedToken, Employee } from "../types";

export default function AdminDashboard(): React.JSX.Element {
  const [userName, setUserName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [currentAdminId, setCurrentAdminId] = useState<number>(0);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [activeTab, setActiveTab] = useState<"tasks" | "employees">("tasks");
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(true);

  // Add Employee Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [empFirstName, setEmpFirstName] = useState("");
  const [empLastName, setEmpLastName] = useState("");
  const [empEmail, setEmpEmail] = useState("");
  const [empGender, setEmpGender] = useState("");
  const [empRole, setEmpRole] = useState("employee");
  const [empPassword, setEmpPassword] = useState("");
  const [creatingEmp, setCreatingEmp] = useState(false);

  // Delete Employee confirmation state
  const [deletingEmp, setDeletingEmp] = useState<Employee | null>(null);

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
      }
    } catch (err) {
      console.error("Error fetching todos:", err);
    }
  }, [navigate]);

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/employees`, {
        headers: getAuthHeaders(),
      });

      if (res.status === 401 || res.status === 403) {
        removeAuthToken();
        navigate("/login");
        return;
      }

      const data = await res.json();
      if (res.ok) {
        setEmployees(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Error fetching employees:", err);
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
      if (decoded.role !== "admin") {
        toast.error("Access denied. Admin rights required.");
        navigate("/dashboard");
        return;
      }

      setUserName(decoded.firstName || "Admin");
      setCompanyName(decoded.companyName || "Workspace");
      setCurrentAdminId(decoded.id);

      Promise.all([fetchTodos(), fetchEmployees()]).finally(() => {
        setLoading(false);
      });
    } catch (e) {
      removeAuthToken();
      navigate("/login");
    }
  }, [navigate, fetchTodos, fetchEmployees]);

  const toggleDescription = (id: number) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCreateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!empFirstName.trim() || !empLastName.trim() || !empEmail.trim()) {
      toast.error("First name, last name, and email are required");
      return;
    }

    setCreatingEmp(true);
    try {
      const res = await fetch(`${API_BASE_URL}/admin/employees`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          firstName: empFirstName.trim(),
          lastName: empLastName.trim(),
          email: empEmail.trim(),
          gender: empGender || null,
          role: empRole,
          password: empPassword || "Employee@123",
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Employee onboarded to workspace successfully!");
        setShowAddModal(false);
        setEmpFirstName("");
        setEmpLastName("");
        setEmpEmail("");
        setEmpGender("");
        setEmpRole("employee");
        setEmpPassword("");
        fetchEmployees();
      } else {
        toast.error(data.error || "Failed to create employee");
      }
    } catch (err) {
      toast.error("Network error while creating employee");
    } finally {
      setCreatingEmp(false);
    }
  };

  const handleDeleteEmployee = async () => {
    if (!deletingEmp) return;

    try {
      const res = await fetch(`${API_BASE_URL}/admin/employees/${deletingEmp.id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Employee removed from workspace");
        setDeletingEmp(null);
        fetchEmployees();
        fetchTodos();
      } else {
        toast.error(data.error || "Failed to delete employee");
      }
    } catch (err) {
      toast.error("Error deleting employee");
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300";
      case "In Progress":
        return "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300";
      default:
        return "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300";
    }
  };

  return (
    <div className="w-full py-2 text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full">
              👑 Admin Console
            </span>
            {companyName && (
              <span className="inline-flex items-center space-x-1 text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
                <FaBuilding size={10} />
                <span>{companyName}</span>
              </span>
            )}
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
            Welcome, {userName}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Manage company tasks, broadcast team alerts, and onboard employees to your workspace.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/add-alert"
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl text-sm font-semibold shadow hover:shadow-md transition"
          >
            <span>📢 New Task Alert</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            <FaUserPlus className="text-indigo-600 dark:text-indigo-400" />
            <span>+ Add Employee</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 dark:border-slate-800 mb-8">
        <button
          type="button"
          onClick={() => setActiveTab("tasks")}
          className={`flex items-center space-x-2 py-3 px-5 text-sm font-bold border-b-2 transition cursor-pointer ${
            activeTab === "tasks"
              ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
              : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300"
          }`}
        >
          <FaTasks />
          <span>Workspace Tasks ({todos.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("employees")}
          className={`flex items-center space-x-2 py-3 px-5 text-sm font-bold border-b-2 transition cursor-pointer ${
            activeTab === "employees"
              ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
              : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300"
          }`}
        >
          <FaUsers />
          <span>Team & Employees ({employees.length})</span>
        </button>
      </div>

      {activeTab === "tasks" ? (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
            <StatCard title="Company Tasks" count={todos.length} color="indigo" />
            <StatCard title="Employees" count={employees.length} color="purple" />
            <StatCard
              title="Pending"
              count={todos.filter((t) => t.status === "Pending").length}
              color="slate"
            />
            <StatCard
              title="In Progress"
              count={todos.filter((t) => t.status === "In Progress").length}
              color="amber"
            />
            <StatCard
              title="Completed"
              count={todos.filter((t) => t.status === "Completed").length}
              color="emerald"
            />
          </div>

          {/* Todo Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 dark:text-white text-base">
                All Tasks in {companyName}
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                {todos.length} records found
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-3.5 text-left">Title</th>
                    <th className="px-6 py-3.5 text-left">Description</th>
                    <th className="px-6 py-3.5 text-left">Status</th>
                    <th className="px-6 py-3.5 text-left">Assigned To</th>
                    <th className="px-6 py-3.5 text-left">Updated By</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-slate-400">
                        Loading workspace records...
                      </td>
                    </tr>
                  ) : todos.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-slate-400">
                        No tasks yet in {companyName}. Click "New Task Alert" to create one.
                      </td>
                    </tr>
                  ) : (
                    todos.map((todo) => (
                      <tr key={todo.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                        <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                          {todo.title}
                        </td>
                        <td className="px-6 py-4 max-w-xs sm:max-w-md">
                          {todo.description.length > 50 ? (
                            <>
                              <span className="text-slate-600 dark:text-slate-400">
                                {expanded[todo.id]
                                  ? todo.description
                                  : `${todo.description.slice(0, 50)}...`}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleDescription(todo.id)}
                                className="ml-2 text-indigo-600 dark:text-indigo-400 text-xs font-medium hover:underline inline"
                              >
                                {expanded[todo.id] ? "Less" : "More"}
                              </button>
                            </>
                          ) : (
                            <span className="text-slate-600 dark:text-slate-400">{todo.description}</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusBadgeClass(
                              todo.status
                            )}`}
                          >
                            {todo.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">
                          {todo.user?.firstName || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {todo.updatedBy?.firstName || "—"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Employees Management View */
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center flex-wrap gap-3">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white text-base">
                {companyName} — Employee Accounts
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Onboard and manage staff members who have access to this workspace
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center space-x-1.5 cursor-pointer"
            >
              <FaUserPlus />
              <span>Add Employee</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3.5 text-left">Employee Name</th>
                  <th className="px-6 py-3.5 text-left">Work Email</th>
                  <th className="px-6 py-3.5 text-left">Gender</th>
                  <th className="px-6 py-3.5 text-left">Workspace Role</th>
                  <th className="px-6 py-3.5 text-left">Assigned Tasks</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-400">
                      No employees added to this workspace yet. Click "Add Employee" above.
                    </td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                      <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                        {emp.firstName} {emp.lastName}
                        {emp.id === currentAdminId && (
                          <span className="ml-2 text-[10px] bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded font-bold">
                            You (Manager)
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{emp.email}</td>
                      <td className="px-6 py-4 text-slate-500">{emp.gender || "—"}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            emp.role === "admin"
                              ? "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300"
                              : "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                          }`}
                        >
                          {emp.role === "admin" ? "Workspace Admin" : "Employee"}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-indigo-600 dark:text-indigo-400">
                        {emp.todoCount}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {emp.id !== currentAdminId && (
                          <button
                            type="button"
                            onClick={() => setDeletingEmp(emp)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition cursor-pointer"
                            title="Remove employee from workspace"
                            aria-label="Remove employee"
                          >
                            <FaTrash size={14} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 w-full max-w-lg relative animate-slide-down border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100">
            <button
              type="button"
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-xl cursor-pointer"
              onClick={() => setShowAddModal(false)}
            >
              &times;
            </button>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
              Add Employee to {companyName}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Create login credentials for your employee in this workspace
            </p>

            <form onSubmit={handleCreateEmployee} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alice"
                    value={empFirstName}
                    onChange={(e) => setEmpFirstName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Smith"
                    value={empLastName}
                    onChange={(e) => setEmpLastName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alice@company.com"
                    value={empEmail}
                    onChange={(e) => setEmpEmail(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Gender
                  </label>
                  <select
                    value={empGender}
                    onChange={(e) => setEmpGender(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Role in Workspace
                  </label>
                  <select
                    value={empRole}
                    onChange={(e) => setEmpRole(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="employee">Employee</option>
                    <option value="admin">Workspace Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Temporary Password
                  </label>
                  <input
                    type="password"
                    placeholder="Leave empty for Employee@123"
                    value={empPassword}
                    onChange={(e) => setEmpPassword(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingEmp}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {creatingEmp ? "Adding..." : "Add to Workspace"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingEmp && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 w-full max-w-sm animate-slide-down border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 text-center">
              Remove Employee?
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center mb-6">
              Are you sure you want to remove{" "}
              <strong className="text-slate-800 dark:text-slate-200">
                {deletingEmp.firstName} {deletingEmp.lastName}
              </strong>{" "}
              from {companyName}?
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeletingEmp(null)}
                className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteEmployee}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition shadow-xs cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface StatCardProps {
  title: string;
  count: number;
  color: "indigo" | "purple" | "slate" | "amber" | "emerald";
}

function StatCard({ title, count, color }: StatCardProps) {
  const colorMap = {
    indigo: "text-indigo-600 dark:text-indigo-400 bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/40",
    purple: "text-purple-600 dark:text-purple-400 bg-purple-50/70 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900/40",
    slate: "text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
    amber: "text-amber-600 dark:text-amber-400 bg-amber-50/70 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/40",
    emerald: "text-emerald-600 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/40",
  };

  return (
    <div className={`p-5 rounded-2xl border shadow-xs ${colorMap[color]}`}>
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
        {title}
      </h4>
      <p className="text-3xl font-extrabold">{count}</p>
    </div>
  );
}
