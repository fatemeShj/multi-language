import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-200 min-h-screen p-4">
      <nav>
        <ul>
          <li className="mb-4">
            <a href="#" className="text-gray-700 hover:text-blue-600">
              خانه
            </a>
          </li>
          <li className="mb-4">
            <a href="#" className="text-gray-700 hover:text-blue-600">
              گزارش‌ها
            </a>
          </li>
          <li className="mb-4">
            <a href="#" className="text-gray-700 hover:text-blue-600">
              تنظیمات
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
