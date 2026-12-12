const API = process.env.API_URL ?? "http://localhost:8000/api/students";

export type Student = {
  id: number;
  student_code: string;
  full_name: string;
  email: string;
  date_of_birth: string;
  class_name: string;
  created_at: string;
};

export type StudentInput = Omit<Student, "id" | "created_at">;

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    cache: "no-store",
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (!res.ok) {
    let message = "Có lỗi xảy ra";
    try {
      const body = await res.json();
      if (typeof body.detail === "string") message = body.detail;
      else if (Array.isArray(body.detail)) message = "Dữ liệu không hợp lệ";
    } catch {}
    throw new ApiError(res.status, message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const getStudents = (keyword?: string) =>
  request<Student[]>(
    keyword ? `${API}?keyword=${encodeURIComponent(keyword)}` : API,
  );

export const getStudent = (id: number) => request<Student>(`${API}/${id}`);

export const createStudent = (data: StudentInput) =>
  request<Student>(API, { method: "POST", body: JSON.stringify(data) });

export const updateStudent = (id: number, data: StudentInput) =>
  request<Student>(`${API}/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteStudent = (id: number) =>
  request<void>(`${API}/${id}`, { method: "DELETE" });
