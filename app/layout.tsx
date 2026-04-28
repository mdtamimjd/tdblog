import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";



const poppins = Poppins({
  variable: "--font-popins",
  weight: "600",
  subsets: ["latin"],
  preload: false, // 👈 important
});

export const metadata: Metadata = {
  title: "TdBloger",
  description: "Daily life blog || tdbloger",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={` ${poppins.variable} font-poppins h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}</body>
    </html>
  );
}
