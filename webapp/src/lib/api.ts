import { config } from "@/lib/config";
import { z } from "zod";

const tokenResponseSchema = z.object({ access_token: z.string(), token_type: z.string() });

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function jsonReturn<T>(
  path: string,
  data: object,
  schema: z.ZodType<T>
): Promise<T> {
  const response = await fetch(`${config.backendUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return schema.parse(await response.json());
}

export async function signIn(
  email: string,
  password: string
) {
  return jsonReturn("/auth/token", { email: email, password: password }, tokenResponseSchema);
}

export async function signUp(
  firstName: string,
  lastName: string,
  email: string,
  password: string
) {
  return jsonReturn("/auth/register",
    {
      first_name: firstName,
      last_name: lastName,
      email: email,
      password: password
    },
    tokenResponseSchema);
}
