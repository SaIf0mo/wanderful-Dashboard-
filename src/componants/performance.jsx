import React from "react";
import { trafficSources } from "./Data";
// لا تنسى استيراد جميع الأيقونات التي تحتاجها

export default function Performance() {
  // محيط الدائرة لحساب الـ strokeDashoffset
  // (2 * Math.PI * r) => (2 * 3.14159 * 20) ≈ 125.66
  const circumference = 125.66;
  const radius = 20;

  return (
    <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300">
      <h3 className="text-xl font-bold text-white mb-6">Traffic Sources</h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {trafficSources.map((src, i) => {
          const Icon = src.icon;
          const strokeDashoffset =
            circumference - (src.value / 100) * circumference;
          return (
            <div className="text-center group" key={i}>
              <div className="relative mb-2">
                <svg
                  className="w-20 h-20 mx-auto transform group-hover:scale-105 transition-transform duration-300"
                  viewBox="0 0 48 48"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke={src.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(-90 24 24)"
                    strokeDasharray={circumference}
                    style={{
                      strokeDashoffset: strokeDashoffset,
                      transition: "stroke-dashoffset 1s ease-out",
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-colors">
                    <Icon
                      className="w-4 h-4"
                      style={{ color: `${src.color}` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-white font-semibold text-sm">{src.name}</p>
              <p className="text-2xl font-bold text-white">{src.value}%</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
