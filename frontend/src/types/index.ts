export interface User {
  id: number | string;
  name: string;
  email?: string;
  role: string;
  gender?: string | null;
  companyId?: number | null;
  companyName?: string | null;
}

export interface DecodedToken {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  gender?: string | null;
  role: string;
  companyId?: number | null;
  companyName?: string | null;
  exp?: number;
  iat?: number;
}

export interface TodoUser {
  id: number;
  firstName: string;
  lastName: string;
  email?: string;
  role?: string;
}

export type TodoStatus = "Pending" | "In Progress" | "Completed";

export interface Todo {
  id: number;
  title: string;
  description: string;
  status: TodoStatus | string;
  createdAt: string;
  userId: number;
  user?: TodoUser;
  updatedById?: number | null;
  updatedBy?: TodoUser | null;
  companyId?: number | null;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string | null;
  role: string;
  todoCount: number;
  companyId?: number | null;
}
