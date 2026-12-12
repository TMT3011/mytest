"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/actions";
import type { Student } from "@/lib/api";

type Props = {
  title: string;
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  student?: Student;
};

const fields = [
  { name: "student_code", label: "Mã sinh viên", type: "text" },
  { name: "full_name", label: "Họ tên", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "date_of_birth", label: "Ngày sinh", type: "date" },
  { name: "class_name", label: "Lớp", type: "text" },
] as const;

export default function StudentForm({ title, action, student }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-semibold mb-4">{title}</h1>

      {state.error && (
        <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-medium mb-1">{f.label}</label>
            <input
              name={f.name}
              type={f.type}
              required
              defaultValue={student?.[f.name] ?? ""}
              className="w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>
        ))}

        <div className="flex gap-2">
          <button
            disabled={pending}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {pending ? "Đang lưu..." : "Lưu"}
          </button>
          <Link href="/students" className="rounded bg-gray-200 px-4 py-2">
            Hủy
          </Link>
        </div>
      </form>
    </div>
  );
}
