import Link from "next/link";
import { getStudents } from "@/lib/api";
import { removeStudent } from "@/app/actions";
import DeleteButton from "@/components/DeleteButton";

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ keyword?: string }>;
}) {
  const { keyword } = await searchParams;
  const students = await getStudents(keyword);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <form className="flex gap-2">
          <input
            name="keyword"
            defaultValue={keyword}
            placeholder="Tìm theo tên hoặc mã SV"
            className="rounded border border-gray-300 px-3 py-2"
          />
          <button className="rounded bg-gray-200 px-4 py-2">Tìm</button>
        </form>
        <Link
          href="/students/new"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          + Thêm sinh viên
        </Link>
      </div>

      <div className="overflow-x-auto rounded border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              {["ID", "Mã SV", "Họ tên", "Email", "Ngày sinh", "Lớp", ""].map(
                (h) => (
                  <th key={h} className="px-4 py-2">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {students.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  Chưa có sinh viên nào
                </td>
              </tr>
            )}
            {students.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="px-4 py-2">{s.id}</td>
                <td className="px-4 py-2">{s.student_code}</td>
                <td className="px-4 py-2">{s.full_name}</td>
                <td className="px-4 py-2">{s.email}</td>
                <td className="px-4 py-2">{s.date_of_birth}</td>
                <td className="px-4 py-2">{s.class_name}</td>
                <td className="flex gap-2 px-4 py-2">
                  <Link
                    href={`/students/${s.id}/edit`}
                    className="rounded bg-yellow-400 px-3 py-1 text-sm"
                  >
                    Sửa
                  </Link>
                  <form action={removeStudent.bind(null, s.id)}>
                    <DeleteButton />
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
