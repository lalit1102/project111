// src/app/layout.tsx

import type { Metadata } from "next";

import "./globals.css";

import MainLayout from "@/src/common components/layout/MainLayout";

import ThemeProvider from "@/src/srsserver/SRSserverDashboard/providers/ThemeProvider";
import QueryProvider from "@/src/srsserver/SRSserverDashboard/providers/QueryProvider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Streaming Dashboard",
  description:
    "SRS Server & MediaMTX Monitoring Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <QueryProvider>
            <MainLayout>
              {children}
                 <Toaster
              position="top-right"
              richColors
              closeButton
            />
            </MainLayout>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}