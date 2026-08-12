import React from "react";
import { Menu, Search, Bell, ChevronDown } from "lucide-react";
import DarkBtn from "./DarkBtn";

const Header = ({ active, setSideBar, time }) => {
  return (
    <section
      id="header"
      className="bg-white/10 dark:bg-black/10 backdrop-blur-xl lg:mx-none border-b border-white/20 px-8 py-6 rounded-xl"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* Click event----- */}
          <button
            // onClick={() => setSideBar(true)}
            className="lg:hidden text-white/70 dark:text-black hover:text-white p-2 rounded-xl hover:bg-white/10 cursor-pointer"
          >
            <Menu
              // color="white"
              className="w-6 h-6"
              onClick={() => setSideBar(true)}
            />
          </button>
          <div>
            <h2 className="font-bold text-3xl bg-gradient-to-r from-white to-white/70 capitalize bg-clip-text text-transparent">
              {active}
            </h2>
            <p className="mt-1 text-white/70 text-sm">
              {time.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-3 w-96 group hover:bg-white/20">
            <Search className="h-5 w-5 text-white/50 mr-3 group-hover:text-white/70" />
            {/*  */}
            <input
              type="text"
              placeholder="search with AI . . . ."
              className="bg-transparent text-white placeholder-white/50 focus:outline-none flex-1"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button className="relative p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-2xl group cursor-pointer">
              <Bell className="h-6 w-6" />
              <span className="absolute -right-1 -top-1 h-5 w-5 bg-gradient-to-r from-pink-500 to-red-500 rounded-full text-xs text-white flex items-center justify-center">
                3
              </span>
            </button>
            {/* ------------Dark Button------ */}
            <DarkBtn />
          </div>
          <div className="md:flex items-center space-x-0 md:space-x-3 ml-4 bg-white/10 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/20 hover:bg-white/20 group cursor-pointer">
            <div className="hidden md:block text-right">
              <p className="text-white text-left font-semibold">
                Alexs-Sanches
              </p>
              <p className="md:text-left  text-white/60 text-sm">
                Legand of Arsenal
              </p>
            </div>
            <div className="relative">
              <div className="h-12 w-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110">
                <span className="text-white font-bold">Am</span>
              </div>
              {/* ----- Animation pulse ----------------------------------------------- */}
              <div className="absolute bottom-0.5 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse">
                <ChevronDown className="h-3 w-3 text-white/10 group-hover:text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
