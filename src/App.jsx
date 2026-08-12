import React, { useEffect, useState } from "react";
// import Footer from "./componants/footer.jsx";
import SideBar from "./componants/SideBar.jsx";
import Header from "./componants/Header.jsx";
import Cards from "./componants/Cards.jsx";
import Analytics from "./componants/Analytics.jsx";
import LiveActivity from "./componants/LiveActivity.jsx";
import Performance from "./componants/performance.jsx";
import SystemPerformance from "./componants/SystemPerformance.jsx";
import AnalyticShow from "./componants/AnalyticShow.jsx";
import { Icons_Name } from "./componants/SideBar.jsx";
import { Download, Plus } from "lucide-react";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [sideBar, setSideBar] = useState();
  const [active, setActive] = useState("Overway");
  const [time, setTime] = useState(new Date());
  useEffect(()=>{
    darkMode? 
    document.documentElement.classList.add('dark'):
    document.documentElement.classList.remove('dark')
  },[darkMode])
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  });
  // Resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSideBar(true);
      } else {
        setSideBar(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  // pull Icon from Array
  const activeIcon = Icons_Name.find((item) => item.name == active);
  console.log(activeIcon);
  return (
    <section id="dashboard" className={`flex min-h-screen relative z-10`}>
      <SideBar
        sideBar={sideBar}
        setSideBar={setSideBar}
        active={active}
        setActive={setActive}
      />

      <div className="flex flex-col w-full">
        <Header
          active={active}
          setSideBar={setSideBar}
          time={time}
          className="h-fit"
        />
        {/* condition for Overveiow */}
        {active === "Overway" && (
          <>
            <div className="p-6">
              <Cards />
            </div>
            <div className="px-11 grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Analytics />
              {/*  */}
              <LiveActivity />
            </div>
            {/* Performance */}
            <div className="grid grid-cols-1 gap-8 my-8 px-11 lg:grid-cols-2">
              <Performance />

              <SystemPerformance />
            </div>
          </>
        )}
        <div className="my-8 mx-2">
          {active === "analytics" && <AnalyticShow />}
        </div>
        {/* \\condition for Overveiow -----------------*/}
        
        {/* All menu Icons--and -- discription */}
        {active == "Performance" ||
        active == "Customer" ||
        active == "Sales" ||
        active == "Sales" ||
        active == "Products" ||
        active == "Settings" ? (
          <>
            <div className="my-8 mx-2">
              <div className="flex flex-col  group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                  {activeIcon &&
                    React.createElement(activeIcon.icon, {
                      className: "h-10 w-10 text-white",
                    })}
                </div>
                <h2 className="font-bold text-2xl capitalize bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mx-auto my-4">
                  {active} Management
                </h2>
                <p className="text-white/50 text-lg mx-auto max-w-md text-center group-hover:text-white/90 ">
                  Advinced {active} management features coming soon with
                  AI-powered Automation.
                </p>
                <div className="flex items-center justify-center space-x-4 mt-4">
                  <button className="px-6 py-3 bg-gradient-to-r from-purple-400 to-blue-500 text-white font-bold rounded-2xl hover:shadow-lg hover:scale-102 cursor-pointer flex items-center gap-0.5">
                    <Plus className="h-5 w-5" /> Create New
                  </button>
                  <button className="px-8 py-3 bg-white/10 backdrop-blur-md rounded-2xl text-white font-bold border border-white/20 hover:bg-white/20 hover:shadow-sm flex items-center gap-0.5 cursor-pointer">
                    <Download className="h-5 w-5 text-white" /> Export Data
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          ""
        )}
      </div>
    </section>
  );
};

export default App;
