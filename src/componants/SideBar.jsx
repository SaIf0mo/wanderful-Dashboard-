import React, { useState } from "react";
import {
  Sparkle,
  Crown,
  House,
  MonitorCog,
  Users,
  Activity,
  DollarSign,
  Package,
  BarChart2,
} from "lucide-react";

export const Icons_Name = [
  {
    icon: House ,
    name: "Overway",
    gradient: "bg-gradient-to-rb from-brown-400 to-pink-600",
  },
  {
    icon: Activity ,
    name: "Performance",
    gradient: "bg-gradient-to-rb from-brown-400 to-pink-600",
  },
  {
    icon: Users ,
    name: "Customer",
    gradient: "bg-gradient-to-rb from-brown-400 to-pink-600",
  },
  {
    icon: DollarSign ,
    name: "Sales",
    gradient: "bg-gradient-to-rb from-brown-400 to-pink-600",
  },
  {
    icon: Package ,
    name: "Products",
    gradient: "bg-gradient-to-rb from-brown-400 to-pink-600",
  },
  {
    icon: BarChart2 ,
    name: "analytics",
    gradient: "bg-gradient-to-rb from-brown-400 to-pink-600",
  },
  {
    icon: MonitorCog,
    name: "Settings",
    gradient: "bg-gradient-to-rb from-gray-900 to-pink-600",
  },
];
const SideBar = ({ sideBar, setSideBar, active, setActive }) => {
  return (
    <div
      className={`fixed inset-y-0 left-0 z-20 w-64 bg-white/10 backdrop-blur-2xl border-r border-white/20 transform transition-all duration-500 ease-out
      ${sideBar ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0 lg:static lg:inset-0`}
    >
      <div className="flex items-center justify-between h-20 px-8 border-b border-white/20">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="flex items-center justify-center h-12 w-12 rounded-2xl shadow-2xl bg-gradient-to-r from-cyan-400 to-blue-500">
              <Sparkle className="h-7 w-7 text-white" />
            </div>
          </div>
          <div>
            {/* Text Gradient => bg-clip-text text-transparent */}
            <h1 className="text-2xl font-bold font-stretch-95% bg-gradient-to-l from-white to-white/80 bg-clip-text text-transparent">
              Eng\ Saif
            </h1>
            <p className="text-white/80 text-sm font-medium">Admin_Dashboard</p>
          </div>
        </div>
        <button
          className={`lg:hidden ml-1 rounded text-white/80 hover:text-white cursor-pointer hover:bg-white/10 flex items-center justify-center p-2`}
          onClick={() => {
            setSideBar(false);
          }}
        >
          X
        </button>
      </div>
      {/* NavLinks------------ */}
      <nav className="my-6 px-5 space-y-2 ">
        {/* TODO: map method ----------------------*/}
        {Icons_Name.map((item, idx) => {
          return (
            <button
              onClick={() => {
                setActive(item.name);
                setSideBar(false);
              }}
              key={idx}
              className={`w-full flex items-center px-6 py-2 text-left rounded-xl group relative overflow-hidden  cursor-pointer ${
                active === item.idx
                  ? "bg-white/80 text-white shadow-xl scale-103"
                  : "text-white/70 hover:text-white hover:bg-white/10 hover:scale-104"
              } `}
            >
              {/* condition Rendering */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-30 `}
              ></div>
              <div className="relative p-2 mr-4 rounded-xl bg-gradient-to-r group-hover:scale-110 group-hover:bg-white/40 z-10">
                {<item.icon />}
              </div>
              <span
                className={`relative text-white/60 hover:text-white font-semibold z-10 ${item.gradient}`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </nav>
      {/*\\ NavLinks------------ //*/}
      {/* -Footer- */}
      <div className="absolute bottom-0 left-0 right-0 md:p-4 p-3">
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-10 -translate-y-10"></div>
          <div className="relative">
            <div className="flex items-center space-x-2 md:space-x-2 lg:space-x-3 mb-2">
              <div className="p-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl">
                <Crown className="text-white h-6 w-6" />
              </div>
              {/* Discription */}
              <div>
                <h3 className="text-white font-black">Ultra Pro</h3>
                <p className="text-white/60 text-sm">Advanced Analytics</p>
              </div>
            </div>
            <button
              className={`w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-2xl font-bold hover:shadow-2xl hover:scale-102 cursor-pointer`}
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
      {/*\\ -Footer- //*/}
    </div>
  );
};

export default SideBar;
