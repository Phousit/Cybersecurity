"use client";

import React from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts";

export default function RadialProgress({ value = 40, color  }) {
  const data = [{ name: "progress", value }];

  return (
    <div className="w-30 h-30">
      <ResponsiveContainer>
        <RadialBarChart
          cx="60%"
          cy="50%"
          innerRadius="50%"
          outerRadius="100%"
          barSize={10}
          data={data}
          startAngle={360}
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 50]} dataKey="value" tick={false} />
          <RadialBar
            dataKey="value"
            cornerRadius={10}
            fill={color}
             background={{ fill: "#222" }}
          />
        </RadialBarChart>
      </ResponsiveContainer>

      <div className="text-center -mt-18 ml-6 text-orange-400 font-semibold text-xl">
        {value}%
      </div>
    </div>
  );
}
