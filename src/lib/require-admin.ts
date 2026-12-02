import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

type AdminToken = {
  role?: string;
};

export async function requireAdmin() {
  const token = (await cookies()).get("token")?.value;

  if (!token || !process.env.JWT_SECRET) {
    return false;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET) as AdminToken;
    return payload.role === "ADMIN";
  } catch {
    return false;
  }
}