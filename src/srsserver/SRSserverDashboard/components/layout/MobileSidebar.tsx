"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Radio,
  Server,
} from "lucide-react";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Streams",
    href: "/streams",
    icon: Radio,
  },
  {
    label: "Servers",
    href: "/servers",
    icon: Server,
  },
  
];

export default function MobileSidebar() {
  const pathname =
    usePathname();

  return (
    <div
      className="
        lg:hidden
        sticky
        top-[80px]
        z-40
        border-b
        border-slate-200
        dark:border-slate-800
        bg-white/90
        dark:bg-[#081028]/90
        backdrop-blur
      "
    >
      <div className="flex items-center gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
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
                  gap-2
                  whitespace-nowrap
                  rounded-2xl
                  px-4
                  py-2
                  text-sm
                  transition-all
                  ${
                    active
                      ? `
                        bg-cyan-500
                        text-black
                        font-semibold
                      `
                      : `
                        bg-slate-100
                        dark:bg-slate-900
                        text-slate-700
                        dark:text-slate-300
                      `
                  }
                `}
              >
                <Icon size={16} />

                <span>
                  {item.label}
                </span>
              </Link>
            );
          }
        )}
      </div>
    </div>
  );
}