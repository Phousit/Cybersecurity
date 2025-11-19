"use client";

import React from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

const markers = [
  { coordinates: [-100, 40] },
  { coordinates: [-52, -15] },
  { coordinates: [10, 50] },
  { coordinates: [78, 22] },
  { coordinates: [138, 36] },
  { coordinates: [60, 60] },
  { coordinates: [-110, 60] },
];

export default function ThreatMap() {
  return (
    <div className="bg-[#1b1b1b] p-4 rounded-xl h-[320px]">
      <p className="text-white font-bold text-lg mb-3">Threat Map</p>

      <ComposableMap projection="geoEqualEarth" className="w-full h-full">
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                style={{
                  default: { fill: "#333", stroke: "#444", strokeWidth: 0.3 },
                  hover: { fill: "#555" },
                  pressed: { fill: "#222" },
                }}
              />
            ))
          }
        </Geographies>

        {markers.map(({ coordinates }, i) => (
          <Marker key={i} coordinates={coordinates}>
            <circle
              r={80}
              className="animate-ping fill-orange-600 opacity-70"
            />

            <circle r={30} fill="#ff6b00" stroke="#fff" strokeWidth={0.5} />
          </Marker>
        ))}
      </ComposableMap>
    </div>
  );
}
