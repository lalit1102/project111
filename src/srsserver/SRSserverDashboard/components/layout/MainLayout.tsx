import { ReactNode } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MobileSidebar from "./MobileSidebar";

interface Props {
  children: ReactNode;
}

export default function MainLayout({
  children,
}: Props) {
  return (
    <div
      className="
        min-h-screen
        bg-slate-100
        dark:bg-[#020817]
        text-slate-900
        dark:text-white
        flex
      "
    >
      {/* DESKTOP SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP NAVBAR */}
        <Navbar />

        {/* MOBILE NAVIGATION */}
        <MobileSidebar />

        {/* PAGE CONTENT */}
        <main
          className="
            flex-1
            p-4
            sm:p-6
            lg:p-8
            overflow-x-hidden
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}