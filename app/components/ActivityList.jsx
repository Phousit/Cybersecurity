"use client";
import React from "react";
import { Info,Bug, MessageCircleX,CircleArrowOutUpRight,Proportions,FileDown,ListChecks,ArrowUpRight } from "lucide-react";

export default function ActivityList() {
  const items = [
    { title: "Policy ‘CS Benchmark’ applied", description: "Applied to 3 assets.8 mins ago", icone:<Info size={20} /> },
    { title: "Critical vulnerability detected", description: "Found in nginx server.(CVE-2025-1234)",icone:<Bug size={20} /> },
    { title: "SLA breach in incident #44653", description: "Response time exceeded by.2 hours", icone:< MessageCircleX size={20} /> },
    { title: "Compliance scan started", description: "Manual trigger.by John.D", icone:<CircleArrowOutUpRight size={20} /> },
    { title: "Report scheduled: Monthly Summary", description: "Set to run on May 2, .10:00 UTC", icone:<Proportions size={20} /> },
    { title: "Export completed: Findings (CSV)", description: "45 records downloaded", icone:<FileDown size={20} /> },
    { title: "Remediation task marked complete", description: "Resolved by admin.(Task #942)", icone:<ListChecks size={20} /> },
    { title: "Remediation task marked complete", description: "Resolved by admin.(Task #223)", icone:<ListChecks size={20} /> },
    
  ];

  return (
    <div className="bg-[#1b1b1b] p-4 rounded-xl text-gray-200">
      <div className="flex justify-between mr-2">
        <p className="text-xl font-bold mb-3 text-white">Recent Activity</p>
        <p className="text-gray-500 cursor-pointer hover:text-gray-300 transition">Sort by</p>
      </div>

      <ul className="space-y-3">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-center bg-[#222] p-3 rounded-md text-sm hover:bg-[#2a2a2a] cursor-pointer transition"
          >
            {item.icone}
            <div className="ml-3">
               <p>{item.title}</p>
            {item.description && (
              <p className="text-gray-500 text-xs mt-1">{item.description}</p>
            )}
            </div>
            <ArrowUpRight size={16} className="ml-auto text-gray-500" />


            
           
          </li>
        ))}
      </ul>
    </div>
  );
}
