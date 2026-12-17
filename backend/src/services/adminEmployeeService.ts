import bcrypt from "bcrypt";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { Todo } from "../entities/Todo";

export interface CreateEmployeeInput {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  gender?: string | null;
  role?: string;
  companyId: number;
}

export async function getEmployees(companyId?: number | null): Promise<
  Array<{
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    gender: string | null;
    role: string;
    todoCount: number;
  }>
> {
  const userRepo = AppDataSource.getRepository(User);
  const whereClause: any = {};
  if (companyId) {
    whereClause.companyId = companyId;
  }

  const users = await userRepo.find({
    where: whereClause,
    relations: ["todos"],
    order: { id: "DESC" },
  });

  return users.map((u) => ({
    id: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    gender: u.gender || null,
    role: u.role,
    todoCount: u.todos?.length || 0,
  }));
}

export async function createEmployee({
  firstName,
  lastName,
  email,
  password,
  gender,
  role = "employee",
  companyId,
}: CreateEmployeeInput) {
  if (!email || !firstName || !lastName) {
    throw new Error("First name, last name, and email are required");
  }

  const userRepo = AppDataSource.getRepository(User);
  const existing = await userRepo.findOne({ where: { email } });
  if (existing) {
    throw new Error("User with this email already exists");
  }

  const defaultPassword = password && password.trim() ? password.trim() : "Employee@123";
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  const newUser = userRepo.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    gender: gender || null,
    role: role === "admin" ? "admin" : "employee",
    companyId,
  });

  await userRepo.save(newUser);

  return {
    id: newUser.id,
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    email: newUser.email,
    gender: newUser.gender,
    role: newUser.role,
    companyId: newUser.companyId,
    message: "Employee account created successfully in your company workspace",
  };
}

export async function deleteEmployee(
  id: number,
  currentAdminId: number,
  companyId?: number | null
) {
  if (id === currentAdminId) {
    throw new Error("You cannot delete your own admin account");
  }

  const userRepo = AppDataSource.getRepository(User);
  const todoRepo = AppDataSource.getRepository(Todo);

  const whereClause: any = { id };
  if (companyId) {
    whereClause.companyId = companyId;
  }

  const user = await userRepo.findOne({ where: whereClause });
  if (!user) {
    throw new Error("Employee not found in your company workspace");
  }

  // Clear foreign key references in updatedBy
  await todoRepo.update({ updatedById: id }, { updatedById: null });
  // Delete user's todos
  await todoRepo.delete({ userId: id });
  // Remove user
  await userRepo.remove(user);

  return { message: "Employee account deleted successfully" };
}
