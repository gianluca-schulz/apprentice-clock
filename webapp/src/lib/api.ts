import { config } from "@/lib/config";
import { z } from "zod";

const tokenResponseSchema = z.object({ access_token: z.string(), token_type: z.string() });
const meResponseSchema = z.object({
  id: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});
// A report as the backend sends it (ReportResponse). The date is text like "2026-12-02".
const reportSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  date: z.string(),
  title: z.string(),
  description: z.string(),
});

export type Report = z.infer<typeof reportSchema>;
export type User = z.infer<typeof meResponseSchema>;

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function jsonReturn<T>(
  path: string,
  schema: z.ZodType<T>,
  data?: object,
  method?: "POST" | "GET" | "PATCH"
): Promise<T> {
  const requestMethod = method ?? (data !== undefined ? "POST" : "GET");
  const body = data !== undefined ? JSON.stringify(data) : undefined;
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {};
  if (data !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}${path}`, {
    method: requestMethod,
    headers: headers,
    body: body,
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
  return jsonReturn("/auth/token", tokenResponseSchema, { email: email, password: password });
}

export async function signUp(
  firstName: string,
  lastName: string,
  email: string,
  password: string
) {
  return jsonReturn("/auth/register",
    tokenResponseSchema,
    {
      first_name: firstName,
      last_name: lastName,
      email: email,
      password: password
    }
  );
}

export async function getMe() {
  return jsonReturn("/auth/me", meResponseSchema);
}

// All reports of the signed-in user, newest first.
export async function getReports() {
  return jsonReturn("/reports", z.array(reportSchema));
}

// One report. The backend answers 404 if it does not exist or belongs to someone else.
export async function getReport(reportId: string) {
  return jsonReturn(`/reports/${reportId}`, reportSchema);
}

export async function deleteReport(reportId: string) {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}/reports/${reportId}`, {
    method: "DELETE",
    headers: headers,
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
}

export async function addReport(date: string, title: string, description: string) {
  return jsonReturn(
    "/reports",
    reportSchema,
    {
      date: date,
      title: title,
      description: description,
    },
  );
}

export async function updateReport(reportId: string, title: string, description: string) {
  return jsonReturn(
    `/reports/${reportId}`,
    reportSchema,
    { title: title, description: description },
    "PATCH",
  );
}
