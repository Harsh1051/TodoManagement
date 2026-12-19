import React, { useState } from "react";
import { FaTrash, FaCheckCircle, FaClock, FaSpinner, FaUser } from "react-icons/fa";
import { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onDelete: (todo: Todo) => void;
  onStatusChange: (id: number, status: string) => void;
  setAnyDeleteModalOpen: (open: boolean) => void;
  userRole?: string;
  currentUserId?: number | string;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onDelete,
  onStatusChange,
  setAnyDeleteModalOpen,
  userRole,
  currentUserId,
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const canDelete =
    userRole === "admin" ||
    (currentUserId !== undefined && Number(todo.userId) === Number(currentUserId));

  const handleDelete = () => {
    setShowDeleteModal(true);
    setAnyDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    onDelete(todo);
    setShowDeleteModal(false);
    setAnyDeleteModalOpen(false);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setAnyDeleteModalOpen(false);
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "Completed":
        return {
          borderAccent: "border-l-4 border-l-emerald-500",
          pillBg: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
          icon: <FaCheckCircle className="text-emerald-500 text-xs mr-1.5 flex-shrink-0" />,
        };
      case "In Progress":
        return {
          borderAccent: "border-l-4 border-l-amber-500",
          pillBg: "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
          icon: <FaSpinner className="text-amber-500 text-xs mr-1.5 animate-spin flex-shrink-0" />,
        };
      default:
        return {
          borderAccent: "border-l-4 border-l-slate-400",
          pillBg: "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
          icon: <FaClock className="text-slate-400 text-xs mr-1.5 flex-shrink-0" />,
        };
    }
  };

  const styles = getStatusStyles(todo.status);

  return (
    <>
      <div
        className={`w-full bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 mb-3 sm:mb-4 border border-slate-200/80 dark:border-slate-800 ${styles.borderAccent} shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              {/* Title & Badges */}
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg tracking-tight break-words">
                  {todo.title}
                </h3>
                {todo.user?.role === "admin" && (
                  <span className="text-[10px] font-bold bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 px-2 py-0.5 rounded-full">
                    👑 Admin Broadcast
                  </span>
                )}
              </div>

              {/* Description */}
              <p
                className={`text-slate-600 dark:text-slate-300 text-sm leading-relaxed break-words ${
                  showFull ? "" : "line-clamp-2"
                }`}
              >
                {todo.description}
              </p>

              {todo.description && todo.description.length > 90 && (
                <button
                  type="button"
                  onClick={() => setShowFull(!showFull)}
                  className="text-indigo-600 dark:text-indigo-400 font-bold text-xs mt-1 hover:underline cursor-pointer"
                >
                  {showFull ? "Show Less" : "Read More..."}
                </button>
              )}
            </div>

            {/* Delete Action Button */}
            {canDelete && (
              <div className="flex-shrink-0">
                <button
                  type="button"
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition duration-150 cursor-pointer"
                  onClick={handleDelete}
                  title="Delete task"
                  aria-label="Delete task"
                >
                  <FaTrash size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Footer Metadata */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2.5 sm:gap-5 text-xs text-slate-500 dark:text-slate-400">
            {/* Status Selector Pill */}
            <div
              className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-bold ${styles.pillBg}`}
            >
              {styles.icon}
              <select
                value={todo.status || "Pending"}
                onChange={(e) => onStatusChange(todo.id, e.target.value)}
                aria-label="Task status"
                className="bg-transparent dark:bg-slate-800 border-none text-xs font-bold focus:outline-none cursor-pointer pr-1 text-slate-700 dark:text-slate-200"
              >
                <option value="Pending" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Pending</option>
                <option value="In Progress" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">In Progress</option>
                <option value="Completed" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Completed</option>
              </select>
            </div>

            {/* Creator info */}
            {todo.user && (
              <span className="flex items-center space-x-1 font-medium text-slate-500 dark:text-slate-400">
                <FaUser className="text-[10px] text-slate-400" />
                <span>By {todo.user.firstName}</span>
              </span>
            )}

            {/* Created timestamp */}
            {todo.createdAt && (
              <span className="text-slate-400">
                {new Date(todo.createdAt).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}

            {/* Updated by note */}
            {todo.updatedBy && (
              <span className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full">
                Updated by: {todo.updatedBy.firstName}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Modern Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-7 w-full max-w-sm animate-fade-in text-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl">
              <FaTrash />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Delete this task?
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Are you sure you want to permanently delete{" "}
              <strong className="text-slate-800 dark:text-slate-200">"{todo.title}"</strong>?
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={cancelDelete}
                className="flex-1 py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TodoItem;
