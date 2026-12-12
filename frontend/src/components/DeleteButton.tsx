"use client";

export default function DeleteButton() {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm("Xóa sinh viên này?")) e.preventDefault();
      }}
      className="rounded bg-red-600 px-3 py-1 text-sm text-white"
    >
      Xóa
    </button>
  );
}
