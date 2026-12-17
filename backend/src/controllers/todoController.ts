import { Request, Response } from "express";
import {
  getUserTodos,
  createTodo,
  updateTodoStatus,
  deleteTodo,
} from "../services/todoService";

export async function fetchTodos(
  req: Request,
  res: Response
): Promise<void | Response> {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const todos = await getUserTodos(
      req.user.id,
      req.user.companyId,
      req.user.role
    );
    return res.json(todos);
  } catch (error) {
    console.error("Error fetching todos", error);
    return res.status(500).json({ error: "Error fetching todos" });
  }
}

export async function addTodo(
  req: Request,
  res: Response
): Promise<void | Response> {
  const { title, description } = req.body;

  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const todo = await createTodo({
      title,
      description,
      userId: req.user.id,
      companyId: req.user.companyId || null,
    });
    return res.status(201).json(todo);
  } catch (error) {
    return res.status(500).json({ error: "Error adding todo" });
  }
}

export async function changeTodoStatus(
  req: Request,
  res: Response
): Promise<void | Response> {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const { status } = req.body;

  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const updated = await updateTodoStatus(id, status, req.user.id);
    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update status" });
  }
}

export async function removeTodo(
  req: Request,
  res: Response
): Promise<void | Response> {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  try {
    await deleteTodo(id);
    return res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete todo" });
  }
}
