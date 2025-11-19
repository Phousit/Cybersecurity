import React from 'react';
import Sidebar from './components/Sidebar';
import MetricCard from './components/MetricCard';
import ThreatMap from './components/ThreatMap';
import ActivityList from './components/ActivityList';
import BarChart from "./components/BarChart";
import GaugeChart from "./components/GaugeChart";
import RadialProgress from "./components/RadialProgress";
import ThreatStats from './components/ThreatStats';

export default function Home() {
  return (
    
    <div className="flex">
      <Sidebar />

      <main className="flex-1  p-5 space-y-3 text-white">
        {/* Metrics */}
        <div className="grid grid-cols-4  gap-3 cursor-pointer">
          <MetricCard
        title="Open vulnerabilities"
        percent={12}
        value="235"
        subtitle="211 last week"
        graph={<BarChart color="#34d399" />}   
      />

      <MetricCard
        title="Active incidents"
        percent={8}
        value="7"
        subtitle="11 last week"
        graph={<RadialProgress color="#f59e0b" />}  
      />

      <MetricCard
        title="Compliance score"
        percent={6}
        value="51%"
        subtitle="47% last week"
        graph={<GaugeChart color="#34d399" />}  
      />

      <MetricCard
        title="Time to remediate"
        percent={11}
        value="2d:6h"
        subtitle="2d:8h last week"
        graph={<BarChart color="#f59e0b" />}  
      />
        </div>

         {/* Middle section */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <ThreatMap />
            <ThreatStats />
          </div>
   
          <ActivityList />
          
        </div>

      
      </main>

    </div>
     
  );
}
