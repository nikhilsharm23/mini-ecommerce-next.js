import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Whatbytes | Thoughtful finds for everyday",
  description: "Discover everyday essentials in electronics, clothing, and home.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col">{children}<Footer /></body>
    </html>
  );
}
