import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J.Lamartine — Official Mega Fashion Store",
  description:
    "Egypt's Mega Fashion Store for Women, Men & Kids since 2014.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
