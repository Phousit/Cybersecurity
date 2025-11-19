import React from "react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";
import { findingsData } from "../data/findingsData";
import FindingCard from "../components/FindingCard";
import {
  House,
  ChevronRight,
  LayoutList,
  LayoutGrid,
  ArrowDownToLine,
  Users,
  X,
} from "lucide-react";

const FilterTag = ({ children, hasIcon, isClose, text, isStatic = false }) => (
  <div
    className={`
      flex items-center gap-1.5 rounded-sm py-1 px-3 text-sm transition
      ${
        isStatic
          ? "bg-gray-800 text-white"
          : "bg-gray-700 border border-gray-600 cursor-pointer hover:bg-gray-900"
      }
      ${isClose ? "pt-2" : ""} 
    `}
  >
    {hasIcon && <Users size={16} className="text-gray-400" />}

    {text && <span className="text-white">{text}</span>}
    {children}
    {isClose && <X size={16} className="text-white" />}
  </div>
);

export default function Findings() {
  return (
    <div className="flex h-screen ">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center text-gray-400 text-base">
            <Link href="/">
              <House size={16} />
            </Link>
            <ChevronRight className="mx-2 size-4" />
            <p>Findings</p>
          </div>

          <div className="flex gap-2">
            <button className="p-2 rounded-md bg-gray-800 text-gray-400 hover:bg-gray-700">
              <LayoutList size={20} />
            </button>
            <button className="p-2 rounded-md bg-white/10 text-white">
              <LayoutGrid size={20} />
            </button>
            <button className="py-2 px-4 rounded-md bg-gray-800 text-white font-medium hover:bg-gray-700">
              Export
            </button>
            <button className="p-2 rounded-md bg-gray-800 text-white hover:bg-gray-700">
              <ArrowDownToLine size={20} />
            </button>
          </div>
        </div>

        <h1 className="text-5xl font-light text-white mb-6">Findings</h1>
        <div className="flex gap-2 items-center mb-6">
          <FilterTag text="Team" hasIcon />
          <FilterTag text="is" isStatic />
          <FilterTag text="Cyfocus primary" hasIcon />
          <FilterTag isClose />
        </div>

        <div className="flex flex-col md:flex-row space-x-0  md:space-x-9 pb-6 overflow-x-auto h-[calc(100vh-200px)]">
          {findingsData.map((column, colIndex) => (
            <div key={colIndex} className="flex-shrink-0 w-72 bg-[#1e1e1e] p-4 rounded-lg">
             
              <div className="mb-3 font-semibold flex items-center ">
                
                <span
                  className={`w-3 h-3 rounded-full mr-2 ${
                    column.color
                      ? column.color.replace("text", "bg")
                      : "bg-gray-400"
                  }`}
                ></span>
                <span className="text-gray-300">{column.status}</span>
                <span className="text-gray-500 ml-1">({column.count})</span>
              </div>
            
              <div className="min-h-[100px]">
                {column.cards.map((card, cardIndex) => (
                  <FindingCard key={cardIndex} card={card} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
