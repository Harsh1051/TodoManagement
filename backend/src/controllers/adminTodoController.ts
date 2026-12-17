import { Request, Response } from "express";
import { addTodoAndSendEmail } from "../services/adminTodoService";

export async function addTodo(
  req: Request,
  res: Response
): Promise<Response> {
  const { title, description, sendToAll, selectedEmail } = req.body;
  const companyId = req.user?.companyId;

  try {
    const result = await addTodoAndSendEmail({
      title,
      description,
      sendToAll,
      selectedEmail,
      companyId,
    });
    return res.status(201).json(result);
  } catch (error: any) {
    console.error("❌ Admin Todo Error:", error.message);

    if (
      error.message === "Title and Description are required" ||
      error.message === "User email is required"
    ) {
      return res.status(400).json({ error: error.message });
    }
    if (error.message.includes("not found")) {
      return res.status(404).json({ error: error.message });
    }

    return res.status(500).json({ error: "Internal Server Error" });
  }
}
