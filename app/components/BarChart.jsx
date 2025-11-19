"use client";
import { color } from "d3";
import React from "react";
import { BarChart as ReBarChart, Bar, XAxis, ResponsiveContainer } from "recharts";

const data = [
  { name: "1", value: 30 },
  { name: "2", value: 50 },
  { name: "3", value: 40 },
  { name: "4", value: 60 },
  { name: "5", value: 70 },
  { name: "5", value: 50 },
  { name: "5", value: 40 },
  { name: "5", value: 30 },
  { name: "5", value: 60 },
];

export default function BarChart({color}) {
  return (
    <div style={{ width: "40%", height: 50,  }}>
      <ResponsiveContainer>
        <ReBarChart width={100} height={40} data={data}>
          <Bar dataKey="value" fill={color} />
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}
