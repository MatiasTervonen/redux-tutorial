import type { Metadata } from "next";
import "./globals.css";
import ClientWrapper from "@/components/clientWrapper";

export const metadata: Metadata = {
  title: "Redux tutorial",
  description: "Learn how to use Redux with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950">
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
