"use client";
import { useAuthStore } from "@/action/userStore";
import Link from "next/link";
import { redirect, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
export default function Navbar() {
  const pathname = usePathname();
  const { isAdmin, setAdmin } = useAuthStore()
  useEffect(() => {
    const fc = async () => {
      const req = await fetch("/api/me");
      const res = await req.json()
      setAdmin(res.ok)
      return;
    }
    fc()
  }, [])

  const baseLink = [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blog" },
    { name: "Login", path: "/login" },
  ];

  const adminLink = [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blog" },
    { name: "Create", path: "/create" },
  ];

  const links = isAdmin ? adminLink : baseLink;
  const handlerLogout = async () => {
    const req = await fetch("/api/auth");
    const res = await req.json()
    console.log(res)
    if (res.ok) {
      setAdmin(false)
      redirect("/")
    }
  }

  return (
    <div className="w-full text-black h-20 fixed top-0 z-10 bg-transparent backdrop-blur-sm">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-5">

        {/* Logo */}
        <Link href="/" className="font-bold text-xl dark:text-white">
          Td<b className="text-orange-500">B</b>loger
        </Link>

        {/* Nav Links */}
        <div className="flex gap-5">
          {links.map((link) => {
            const isActive = link.path === "/" ? pathname === "/" : pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                href={link.path}
                className={`px-3 py-1 rounded-md transition ${isActive
                    ? "bg-blue-500 text-white"
                    : "text-black dark:text-white hover:text-blue-500"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
          {
            isAdmin && <button onClick={handlerLogout} className="text-white bg-orange-500 rounded-md py-1 px-3">Logout</button>
          }
        </div>
      </div>
    </div>
  );
}