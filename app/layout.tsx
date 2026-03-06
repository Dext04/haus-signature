import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haus Signature | Crafting Miami's Most Prestigious Residences",
  description:
    "Miami's premier luxury remodeling studio. European-inspired craftsmanship for the most distinguished homes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
