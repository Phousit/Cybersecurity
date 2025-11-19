"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, AlertTriangle, ShieldCheck, CheckSquare, Lock, Plug } from "lucide-react";
export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", icon: <LayoutDashboard size={18} />, href: "/" },
    { name: "Findings", icon: <AlertTriangle size={18} />, href: "/findings" },
    { name: "Incidents", icon: <ShieldCheck size={18} />, href: "/incidents" },
    { name: "Compliance", icon: <CheckSquare size={18} />, href: "/compliance" },
    { name: "Vault", icon: <Lock size={18} />, href: "/vault" },
    { name: "Integrations", icon: <Plug size={18} />, href: "/integrations" },
  ];

  return (
    <div className="flex  flex-col p-6 w-64 h-screen rounded-tr-4xl bg-[#1a1a1a] text-gray-300  ">
      <h1 className="text-xl font-bold mb-6">CY · FOCUS </h1>
      <div className=" ">
        <button className="bg-orange-600 py-2 px-12 font-bold rounded-sm mb-6 mr-1  hover:bg-orange-500 cursor-pointer">
          New task
        </button>
        <button className="bg-orange-600 font-bold py-2 p-3 rounded-sm mb-6  hover:bg-orange-500 cursor-pointer ">
          +
        </button>
      </div>

      <ul className="space-y-1">
        {menu.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className={`flex items-center gap-3 w-full p-2 transition duration-150 ease-in-out rounded-md cursor-pointer 
               ${ pathname === item.href
                  ? "bg-gray-800 border-l-4 border-white text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:border-white border-l-4 border-transparent"
              }`}
            >
              {item.icon}
              <span className="ml-3">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6 text-sm text-gray-500">Help & Docs</div>
    </div>
  );
}
