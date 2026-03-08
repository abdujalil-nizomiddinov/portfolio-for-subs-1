import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zero's Portfolio",
  description:
    "This is a portfolio website created by Abu Coder or Abdujalil Nizomiddinov for subscribers.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[url('/bg.jpeg')] bg-cover bg-center">
      <body className="backdrop-blur-lg bg-black/40">{children}</body>
    </html>
  );
}
