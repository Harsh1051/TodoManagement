import { Request } from "express";

export interface AuthUserPayload {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  gender?: string | null;
  role: string;
  companyId?: number | null;
  companyName?: string | null;
}

export interface AuthRequest extends Request {
  user?: AuthUserPayload;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUserPayload;
    }
  }
}
