import { saveStudent } from "@/app/actions";
import StudentForm from "@/components/StudentForm";

export default function NewStudentPage() {
  return (
    <StudentForm title="Thêm sinh viên" action={saveStudent.bind(null, null)} />
  );
}
