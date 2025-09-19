"use client";

import type React from "react";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";

export function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const searchParams = useSearchParams();

  return (
    <>
      <div className="min-h-screen bg-background flex">
        <Suspense fallback={<div>Loading...</div>}>
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </Suspense>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          <header className="border-b bg-card">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {/* <Menu className="h-4 w-4" /> */}
                  </button>
                  <h2 className="text-2xl font-bold text-foreground">
                    Dashboard
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  {/* <Bell className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground" /> */}
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto">
            <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
          </main>
        </div>
      </div>
    </>
  );
}
