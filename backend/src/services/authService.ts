import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { Company } from "../entities/Company";

export interface SignupInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender?: string | null;
  companyName?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export async function signup({
  firstName,
  lastName,
  email,
  password,
  gender,
  companyName,
}: SignupInput): Promise<{ message: string; companyName: string }> {
  if (!email || !password) {
    throw new Error("Email and password required");
  }

  const userRepo = AppDataSource.getRepository(User);
  const companyRepo = AppDataSource.getRepository(Company);

  const existingUser = await userRepo.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("User already exists");
  }

  // Create separate company workspace for each newly registered user
  const finalCompanyName =
    companyName && companyName.trim()
      ? companyName.trim()
      : `${firstName}'s Workspace`;

  const newCompany = companyRepo.create({
    name: finalCompanyName,
  });
  await companyRepo.save(newCompany);

  const hashedPassword = await bcrypt.hash(password, 10);

  // Newly registered users automatically get Admin level access to their company workspace
  const newUser = userRepo.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    gender: gender || null,
    role: "admin",
    companyId: newCompany.id,
  });

  await userRepo.save(newUser);

  return {
    message: "Company workspace created successfully",
    companyName: newCompany.name,
  };
}

export async function login({
  email,
  password,
}: LoginInput): Promise<{ token: string; user: { id: number; firstName: string; lastName: string; role: string; companyId: number | null; companyName: string } }> {
  const userRepo = AppDataSource.getRepository(User);
  const user = await userRepo.findOne({
    where: { email },
    relations: ["company"],
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  const companyName = user.company?.name || "Workspace";

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      gender: user.gender,
      role: user.role,
      companyId: user.companyId || null,
      companyName,
    },
    secret,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      companyId: user.companyId || null,
      companyName,
    },
  };
}
