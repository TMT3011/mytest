import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Quản lý sinh viên" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="bg-gray-50 text-gray-900">
        <nav className="bg-gray-900 text-white">
          <div className="mx-auto max-w-5xl px-4 py-3">
            <Link href="/students" className="font-semibold">
              Quản lý sinh viên
            </Link>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
