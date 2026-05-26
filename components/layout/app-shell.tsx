"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const navigation = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "📊",
  },
  {
    label: "Resume Builder",
    href: "/resume",
    icon: "📄",
  },
  {
    label: "Job Matching",
    href: "/jobs",
    icon: "💼",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: "📈",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "⚙️",
  },
];

function SidebarLink({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        flex items-center gap-3
        px-4 py-3 rounded-2xl
        transition-all duration-200
        border

        ${
          active
            ? `
              bg-white text-black
              border-white
            `
            : `
              bg-transparent
              text-zinc-400
              border-transparent
              hover:bg-zinc-900
              hover:text-white
              hover:border-zinc-800
            `
        }
      `}
    >
      <span>{icon}</span>

      <span className="text-sm font-medium">
        {label}
      </span>
    </Link>
  );
}

export default function AppShell({
  children,
}: Props) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* SIDEBAR */}
      <aside
        className="
          hidden lg:flex flex-col
          w-72
          border-r border-zinc-900
          bg-zinc-950/60
          backdrop-blur-xl
          p-6
        "
      >
        {/* LOGO */}
        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-tight">
            Orion CV
          </h1>

          <p className="text-zinc-500 text-sm mt-1">
            AI Career Operating System
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-2">
          {navigation.map((item) => (
            <SidebarLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={pathname === item.href}
            />
          ))}
        </nav>

        {/* BOTTOM PANEL */}
        <div className="mt-auto">

          <div
            className="
              border border-zinc-800
              bg-zinc-900/50
              rounded-2xl
              p-4
            "
          >
            <p className="text-xs text-zinc-500">
              Current Workspace
            </p>

            <h3 className="font-semibold mt-2">
              Orion CV AI
            </h3>

            <p className="text-xs text-zinc-600 mt-1">
              Production Environment
            </p>
          </div>

          {/* USER */}
          <div
            className="
              mt-4
              flex items-center gap-3
              border border-zinc-800
              rounded-2xl
              p-3
            "
          >
            <div
              className="
                w-10 h-10 rounded-full
                bg-white text-black
                flex items-center justify-center
                font-bold
              "
            >
              O
            </div>

            <div>
              <p className="text-sm font-medium">
                Orion User
              </p>

              <p className="text-xs text-zinc-500">
                Premium Workspace
              </p>
            </div>
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header
          className="
            h-16
            border-b border-zinc-900
            bg-black/70
            backdrop-blur-xl
            flex items-center justify-between
            px-6
          "
        >
          <div>
            <h2 className="font-semibold">
              Orion Dashboard
            </h2>

            <p className="text-xs text-zinc-500">
              AI-powered career intelligence
            </p>
          </div>

          <button
            className="
              px-4 py-2 rounded-xl
              bg-white text-black
              text-sm font-medium
              hover:bg-zinc-200
              transition
            "
          >
            Upgrade
          </button>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}
