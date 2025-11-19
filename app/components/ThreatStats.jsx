"use client";
import React from "react";

export default function ThreatStats() {
  const data = [
    { location: "Sydney, Australia", value: 72 },
    { location: "New York, USA", value: 58 },
    { location: "Sao Paulo, Brazil", value: 21 },
    { location: "Singapore", value: 12 },
    { location: "Los Angeles, USA", value: 4 },
    { location: "Miami, USA", value: 0.75 },
    { location: "Vientaine, Laos", value: 60 },
    { location: "Bangkok, Thailand", value: 40 },
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-[#1b1b1b] p-4 rounded-xl text-gray-200 mt-2">
    
      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="w-48 text-xm">{item.location}</span>

            <div className="flex-1 bg-[#333] h-3 rounded relative">
              <div
                className="absolute top-0 left-0 h-full rounded bg-gradient-to-r from-orange-500 to-red-600"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              ></div>
            </div>

            <span className="w-10 text-right text-xl">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
