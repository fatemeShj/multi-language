"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <h2 className="text-lg font-bold mb-6">منو</h2>
      <nav className="flex flex-col gap-3">
        <Link href="/dashboard">داشبورد</Link>
        <Link href="/dashboard/reports">گزارش‌ها</Link>
        <Link href="/dashboard/settings">تنظیمات</Link>
      </nav>
    </aside>
  );
}
