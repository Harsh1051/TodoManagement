import React from "react";
import TodoItem from "./TodoItem";
import { Todo } from "../types";
import { FaTasks } from "react-icons/fa";

interface TodosProps {
  todos: Todo[];
  onDelete: (todo: Todo) => void;
  onStatusChange: (id: number, status: string) => void;
  setAnyDeleteModalOpen: (open: boolean) => void;
  userRole?: string;
  currentUserId?: number | string;
}

export default function Todos({
  todos,
  onDelete,
  onStatusChange,
  setAnyDeleteModalOpen,
  userRole,
  currentUserId,
}: TodosProps): React.JSX.Element {
  if (todos.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl p-12 text-center my-6 shadow-xs animate-fade-in transition-colors">
        <div className="w-16 h-16 bg-gradient-to-tr from-indigo-50 to-purple-50 dark:from-indigo-950/60 dark:to-purple-950/40 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-4 text-2xl shadow-inner">
          <FaTasks />
        </div>
        <h3 className="text-lg font-extrabold text-slate-800 dark:text-white mb-1">
          No tasks match your filter
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
          Looks like everything is clear here! Use the "New Task" button above to add a new todo or switch your status filters.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          setAnyDeleteModalOpen={setAnyDeleteModalOpen}
          userRole={userRole}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
}
