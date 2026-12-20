import { config } from "@/lib/config";
import { z } from "zod";
import { fromDayText } from "@/lib/dates";

const tokenResponseSchema = z.object({ access_token: z.string(), token_type: z.string() });
const meResponseSchema = z.object({
  id: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

const reportSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  date: z.iso.date().transform((text) => {
    const date = fromDayText(text);
    if (date === undefined) {
      throw new Error("the backend sent a date that is not a day");
    }
    return date;
  }),
  title: z.string(),
  description: z.string(),
});

const reportPageSchema = z.object({
  items: z.array(reportSchema),
  next_cursor: z.string().nullable(),
});

const signInInput = z.object({
  email: z.email(),
  password: z.string().min(1),
});

const signUpInput = z.object({
  first_name: z.string().trim().min(1).max(32),
  last_name: z.string().trim().min(1).max(32),
  email: z.email(),
  password: z.string().min(8).max(32),
});

const addReportInput = z.object({
  date: z.iso.date(),
  title: z.string(),
  description: z.string(),
});

const updateReportInput = z.object({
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

export async function signIn(email: string, password: string) {
  const input = signInInput.parse({ email: email, password: password });
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const response = await fetch(`${config.backendUrl}/auth/token`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return tokenResponseSchema.parse(await response.json());
}

export async function signUp(
  firstName: string,
  lastName: string,
  email: string,
  password: string
) {
  const input = signUpInput.parse({
    first_name: firstName,
    last_name: lastName,
    email: email,
    password: password,
  });
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const response = await fetch(`${config.backendUrl}/auth/register`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return tokenResponseSchema.parse(await response.json());
}

export async function getMe() {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}/auth/me`, {
    method: "GET",
    headers: headers,
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return meResponseSchema.parse(await response.json());
}

export async function getReports(
  filters: { from?: string; to?: string; cursor?: string; limit?: number } = {},
) {
  const params = new URLSearchParams();
  if (filters.from !== undefined) {
    params.set("from", filters.from);
  }
  if (filters.limit !== undefined) {
    params.set("limit", String(filters.limit));
  }
  if (filters.to !== undefined) {
    params.set("to", filters.to);
  }
  if (filters.cursor !== undefined) {
    params.set("cursor", filters.cursor);
  }
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}/reports?${params.toString()}`, {
    method: "GET",
    headers: headers,
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return reportPageSchema.parse(await response.json());
}

export async function getReport(reportId: string) {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}/reports/${reportId}`, {
    method: "GET",
    headers: headers,
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return reportSchema.parse(await response.json());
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
  const input = addReportInput.parse({
    date: date,
    title: title,
    description: description,
  });
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}/reports`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return reportSchema.parse(await response.json());
}

export async function updateReport(reportId: string, title: string, description: string) {
  const input = updateReportInput.parse({ title: title, description: description });
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${config.backendUrl}/reports/${reportId}`, {
    method: "PATCH",
    headers: headers,
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new ApiError(response.status, "request failed");
  }
  return reportSchema.parse(await response.json());
}
