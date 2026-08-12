import React from "react";
import {
  ArrowUp,
  ChartNoAxesCombined,
  DollarSign,
  Users,
  TrendingUp,
  Activity,
} from "lucide-react";
import { kpiData } from "./Data";

const Cards = () => {
  return (
    <section id="Cards" className="p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
        {kpiData.map((item, id) => {
          const Icon = item.icon;
          return (
            <div
              key={id}
              className="p-6 rounded-2xl shadow-2xl bg-white/20 text-white flex flex-row items-center justify-between gap-5 transition-all duration-300 hover:bg-white/30 hover:scale-[1.02]"
            >
              <div className="flex flex-col justify-between items-center h-full">
                <div
                  className={`px-5 py-3 bg-gradient-to-r ${item.gradient} rounded-2xl text-left self-start`}
                >
                  <div className={`text-2xl font-bold`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="uppercase font-bold text-sm text-white/60">
                  {item.title}
                </div>
                <div className="font-extrabold text-3xl">${item.value}</div>
                <div className="text-sm text-white/60 self-start">
                  {item.description}
                </div>
              </div>
              {/* ---------------------------------- */}
              <div className="flex flex-col justify-between items-center h-full">
                <div className="bg-green-300 md:px-1.5 px-0.5 rounded-full ">
                  {/* ------- */}
                  <p className="text-green-500 text-sm font-bold flex gap-0.5 md:gap-1 ">
                    {/* <ArrowUp className="text-[2px]" /> */}
                    {item.change}
                  </p>
                </div>
                <div
                  className={`bg-white/60 px-6 py-2 rounded-xl bg-gradient-to-r ${item.gradient}`}
                >
                  <ChartNoAxesCombined />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Cards;
