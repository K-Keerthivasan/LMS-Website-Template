import type { Metadata } from "next";
import "./globals.css";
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
