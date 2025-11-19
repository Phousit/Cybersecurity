// components/MetricCard.jsx
"use client";
import React from "react";

export default function MetricCard({ title, percent, value, subtitle, graph }) {
  return (
    <div className="flex-col md:flex-row bg-[#1e1e1e] rounded-xl p-5 border border-[#2a2a2a]  hover:bg-gray-800 h-[180] shadow-md hover:shadow-lg transition">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xl text-white font-bold">{title}</h3>

        <div className=" rounded-lg border-gray-500 border px-2 flex items-center ">
          <p className="text-gray-400 p-0.5 ">{percent}%</p>
        </div>
      </div>

      {graph && (
        <div className="mt-3 flex justify-between items-center">
          <div className="">
            <p className="text-2xl font-semibold">{value}</p>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </div>

          {graph}
        </div>
      )}
    </div>
  );
}
