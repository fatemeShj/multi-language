"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname();

  const sidebarItems = [
    { id: "overview", label: "Overview", href: "/" },
    { id: "analytics", label: "Analytics", href: "/analytics" },
  ];

  return (
    <aside
      className={`bg-card border-r transition-all duration-300 flex flex-col", ${sidebarOpen} ? "w-64" : "w-16"`}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            {/* <BarChart3 className="h-5 w-5 text-primary-foreground" /> */}
          </div>
          {sidebarOpen && (
            <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
          )}
        </div>
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`"w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }
                      
                     `}
                >
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
