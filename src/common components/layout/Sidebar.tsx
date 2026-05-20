"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Radio,
  Server,
} from "lucide-react";

import { useServerStore } from "@/src/srsserver/SRSserverDashboard/store/serverStore";
import { usePlatformStore } from "@/src/stores/usePlatformStore";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Streams",
    href: "/Streams",
    icon: Radio,
  },
];

export default function Sidebar() {
  const pathname =
    usePathname();

  const { platform } = usePlatformStore();

  const {
    servers,
    selectedServerIds,
    toggleServer,
    selectAllServers,
    clearServerSelection,
  } = useServerStore();

  return (
    <aside
      className="
        hidden
        lg:flex
        w-[260px]
        flex-col
        bg-white
        dark:bg-[#081028]
        border-r
        border-slate-200
        dark:border-slate-800
        min-h-screen
        sticky
        top-0
      "
    >
      {/* LOGO */}

      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          Stream Monitor
        </h1>

        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Stream Monitoring System
        </p>
      </div>

      {/* MENU */}

      <nav className="p-4 space-y-2">
        {menuItems.map(
          (item) => {
            const Icon =
              item.icon;

            const active =
              pathname ===
              item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-2xl
                  transition-all
                  ${
                    active
                      ? `
                        bg-cyan-500
                        text-black
                        font-semibold
                      `
                      : `
                        text-slate-600
                        dark:text-slate-300
                        hover:bg-slate-100
                        dark:hover:bg-slate-800
                      `
                  }
                `}
              >
                <Icon size={20} />

                <span>
                  {item.label}
                </span>
              </Link>
            );
          }
        )}
      </nav>

      {/* SERVER SELECTOR */}

      {platform === "srs" && (
        <div className="px-4 pb-4 mt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mt-4 mb-3">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Servers
          </h2>

          <div className="flex items-center gap-2">
            <button
              onClick={
                selectAllServers
              }
              className="text-xs text-cyan-500 hover:underline"
            >
              All
            </button>

            <button
              onClick={
                clearServerSelection
              }
              className="text-xs text-red-500 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {servers.map(
            (server) => {
              const isSelected =
                selectedServerIds.includes(
                  server.id
                );

              return (
                <button
                  key={
                    server.id
                  }
                  onClick={() =>
                    toggleServer(
                      server.id
                    )
                  }
                  className={`
                    w-full
                    rounded-xl
                    border
                    px-3
                    py-2
                    text-left
                    transition-all
                    ${
                      isSelected
                        ? `
                          border-cyan-500
                          bg-cyan-500/10
                        `
                        : `
                          border-slate-200
                          dark:border-slate-700
                          hover:border-cyan-400
                        `
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {
                          server.name
                        }
                      </p>

                      <p className="text-xs text-slate-500 dark:text-slate-400 break-all">
                        {
                          server.baseUrl
                        }
                      </p>
                    </div>

                    <div
                      className={`h-2.5 w-2.5 rounded-full ${
                        isSelected
                          ? "bg-emerald-500"
                          : "bg-slate-500"
                      }`}
                    />
                  </div>
                </button>
              );
            }
          )}
        </div>
      </div>
      )}
    </aside>
  );
}