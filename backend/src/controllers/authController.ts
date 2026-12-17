import { Request, Response } from "express";
import { signup, login } from "../services/authService";

export async function signupController(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const result = await signup(req.body);
    return res.status(201).json(result);
  } catch (error: any) {
    console.error("Signup error:", error.message);
    if (error.message === "Email and password required") {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === "User already exists") {
      return res.status(409).json({ error: error.message });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function loginController(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const result = await login(req.body);
    return res.json(result);
  } catch (error: any) {
    console.error("Login error:", error.message);
    if (error.message === "Invalid credentials") {
      return res.status(401).json({ error: error.message });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
}

