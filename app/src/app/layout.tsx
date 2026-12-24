
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafeSpend",
  description: "Personal Finance Manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
