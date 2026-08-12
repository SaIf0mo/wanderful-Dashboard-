import React from "react";
import { Activity, BarChart3, PieChart, Target } from "lucide-react";

export default function AnalyticShow() {
  return (
    <>
      <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-12 text-center hover:bg-white/15 transition-all duration-500">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
          <BarChart3 className="h-10 w-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mb-4">
          Advanced Analytics Suite
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto mb-8 text-lg">
          Unlock powerful insights with AI-driven analytics, predictive
          modeling, and real-time data visualization.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
              <PieChart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Data insights</h3>
            <p className="text-white/60">
              Deep dive into ypur data with interactive visualizations and
              custom reports
            </p>
          </div>
          <div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Predictive AI</h3>
            <p className="text-white/60">
              Leverage machine learning to predict trends and optimize
              performance.
            </p>
          </div>
          <div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">
              Real-Time monitoring
            </h3>
            <p className="text-white/60">
              Monitor your metric in Real-Time with intelligant alerts and notifications
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
