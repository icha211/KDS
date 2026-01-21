import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KDS - Atlats by Kedai dari Sebrang",
  description: "Welcome to KDS - Atlats by Kedai dari Sebrang. Experience authentic cuisine with modern elegance.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
