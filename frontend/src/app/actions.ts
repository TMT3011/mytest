"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  ApiError,
  createStudent,
  deleteStudent,
  updateStudent,
  type StudentInput,
} from "@/lib/api";

export type FormState = { error?: string };

function parseForm(formData: FormData): StudentInput {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  return {
    student_code: get("student_code"),
    full_name: get("full_name"),
    email: get("email"),
    date_of_birth: get("date_of_birth"),
    class_name: get("class_name"),
  };
}

// id = null: thêm mới, id = số: cập nhật
export async function saveStudent(
  id: number | null,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const data = parseForm(formData);

  try {
    if (id === null) await createStudent(data);
    else await updateStudent(id, data);
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }

  revalidatePath("/students");
  redirect("/students"); // redirect phải nằm ngoài try/catch
}

export async function removeStudent(id: number) {
  await deleteStudent(id);
  revalidatePath("/students");
}
