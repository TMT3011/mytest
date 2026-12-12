import { notFound } from "next/navigation";
import { ApiError, getStudent } from "@/lib/api";
import { saveStudent } from "@/app/actions";
import StudentForm from "@/components/StudentForm";

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studentId = Number(id);
  if (!Number.isInteger(studentId)) notFound();

  let student;
  try {
    student = await getStudent(studentId);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }

  return (
    <StudentForm
      title="Sửa sinh viên"
      action={saveStudent.bind(null, studentId)}
      student={student}
    />
  );
}
