import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GLOBEXIA — Global Intelligence Platform",
  description: "One World. All Markets. One Intelligence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full" style={{ background: "#080D18", color: "#F8FAFC" }}>
        {children}
      </body>
    </html>
  );
}
