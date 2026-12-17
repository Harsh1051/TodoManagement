import { Request, Response } from "express";
import {
  getEmployees,
  createEmployee,
  deleteEmployee,
} from "../services/adminEmployeeService";

export async function fetchEmployeesController(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const companyId = req.user?.companyId || null;
    const employees = await getEmployees(companyId);
    return res.json(employees);
  } catch (error: any) {
    console.error("Error fetching employees:", error.message);
    return res.status(500).json({ error: "Failed to fetch employees" });
  }
}

export async function addEmployeeController(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const { firstName, lastName, email, password, gender, role } = req.body;
    const companyId = req.user?.companyId;

    if (!companyId) {
      return res.status(400).json({ error: "Admin is not associated with any company workspace" });
    }

    const employee = await createEmployee({
      firstName,
      lastName,
      email,
      password,
      gender,
      role: role || "employee",
      companyId,
    });
    return res.status(201).json(employee);
  } catch (error: any) {
    console.error("Error creating employee:", error.message);
    if (
      error.message === "First name, last name, and email are required" ||
      error.message === "User with this email already exists"
    ) {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Failed to create employee" });
  }
}

export async function removeEmployeeController(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? parseInt(rawId[0], 10) : parseInt(rawId, 10);
    const currentAdminId = req.user?.id || 0;
    const companyId = req.user?.companyId || null;

    const result = await deleteEmployee(id, currentAdminId, companyId);
    return res.json(result);
  } catch (error: any) {
    console.error("Error deleting employee:", error.message);
    if (error.message === "You cannot delete your own admin account") {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === "Employee not found in your company workspace") {
      return res.status(404).json({ error: error.message });
    }
    return res.status(500).json({ error: "Failed to delete employee" });
  }
}
