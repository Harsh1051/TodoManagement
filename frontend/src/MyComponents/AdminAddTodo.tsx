import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { API_BASE_URL, getAuthHeaders } from "../utils/api";
import { Employee } from "../types";

export interface AdminTodoPayload {
  title: string;
  description: string;
  sendToAll: boolean;
  selectedEmail?: string;
}

interface AdminAddTodoProps {
  onSubmit: (payload: AdminTodoPayload) => Promise<boolean | void>;
}

export default function AdminAddTodo({
  onSubmit,
}: AdminAddTodoProps): React.JSX.Element {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sendToAll, setSendToAll] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/employees`, {
          headers: getAuthHeaders(),
        });
        if (res.ok) {
          const data = await res.json();
          setEmployees(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Failed to load employees for dropdown", err);
      }
    };
    fetchEmployees();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error("Title and description cannot be empty");
      return;
    }

    if (!sendToAll && !selectedEmail.trim()) {
      toast.error("Please select or enter a recipient user email");
      return;
    }

    const payload: AdminTodoPayload = {
      title: title.trim(),
      description: description.trim(),
      sendToAll,
      ...(sendToAll ? {} : { selectedEmail: selectedEmail.trim() }),
    };

    setLoading(true);
    try {
      const success = await onSubmit(payload);
      if (success !== false) {
        setTitle("");
        setDescription("");
        setSelectedEmail("");
        setSendToAll(true);
      }
    } catch (err) {
      toast.error("Failed to submit task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl text-slate-800 dark:text-slate-100">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 text-center">
        Create Broadcast Task
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Task Title
          </label>
          <input
            type="text"
            placeholder="e.g. Quarterly performance review"
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Task Description
          </label>
          <textarea
            placeholder="Details about this alert or assigned task..."
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            required
          />
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Recipient Target
          </label>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="radio"
                name="sendOption"
                checked={sendToAll}
                onChange={() => setSendToAll(true)}
                className="mr-2 text-indigo-600 focus:ring-indigo-500"
              />
              Send to All Employees (Broadcast)
            </label>
            <label className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="radio"
                name="sendOption"
                checked={!sendToAll}
                onChange={() => setSendToAll(false)}
                className="mr-2 text-indigo-600 focus:ring-indigo-500"
              />
              Send to One Specific Employee
            </label>
          </div>

          {!sendToAll && (
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Select Registered Employee
                </label>
                <select
                  value={selectedEmail}
                  onChange={(e) => setSelectedEmail(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Choose from workspace employees --</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.email}>
                      {emp.firstName} {emp.lastName} ({emp.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Or Enter Email Manually
                </label>
                <input
                  type="email"
                  placeholder="employee@company.com"
                  className="w-full px-3.5 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  value={selectedEmail}
                  onChange={(e) => setSelectedEmail(e.target.value)}
                  required={!sendToAll}
                />
              </div>
            </div>
          )}
        </div>

        <div className="text-center pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-2xl text-sm shadow-md transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Broadcasting..." : "Broadcast Todo & Send Email"}
          </button>
        </div>
      </form>
    </div>
  );
}
