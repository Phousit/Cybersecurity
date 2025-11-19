"use client";

import React from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts";

export default function GaugeChart({ value = 51, color }) {
  
  const data = [{ name: "score", value }];

  return (
    <div className="w-30 h-30">
      <ResponsiveContainer>
        <RadialBarChart
          cx="60%"
          cy="70%"
          innerRadius="50%"
          outerRadius="100%"
          barSize={10}
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} dataKey="value" angleAxisId={0} tick={false} />
          <RadialBar dataKey="value" cornerRadius={10} fill={color}
             background={{ fill: "#222" }} />
        </RadialBarChart>
      </ResponsiveContainer>

      
      
    </div>
  );
}
