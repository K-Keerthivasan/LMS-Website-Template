import type { Metadata } from "next";
import "./globals.css";
import "@/components/lms/demo-banner.css";
import { DemoBanner } from "@/components/lms/demo-banner";
import { ThemeProvider } from "@/components/lms/theme-provider";

export const metadata: Metadata = {
  title: "K2 Learn | Online Course Platform",
  description: "Energetic premium LMS boilerplate for K2 Digital Media.",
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
          <DemoBanner />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
