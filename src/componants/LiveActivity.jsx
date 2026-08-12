import React from 'react'
import { typeStyles, liveActivities } from './Data'
import '../index.css'

const LiveActivity = () => {
  return (
    <div className='bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:bg-white/15 '>
        <div className="flex items-center justify-between mb-6">
            <div>
                <h3 className="text-xl font-bold text-white mb-1">Live Activity</h3>
                <p className="text-white/60 text-sm">Real-time user action</p>
            </div>
            <div className="flex items-center space-x-2">
                {/* Rounded bill */}
                <div className="h-3 w-3 rounded-full animate-pulse bg-green-400"></div>
                <span className="text-white/70 text-xs font-medium">LIVE</span>
            </div>
        </div>
        {/* --================--- */}
             {/* overflow-y-scroll hide-scrollbar -----with .css-------------- */}
        <div className="space-y-4 max-h-80 overflow-y-scroll hide-scrollbar scroll">
            {/* Map  ---------------------*/}
            {liveActivities.map((actv , idx)=>{
                const style = typeStyles[actv.type];
                if (!style) return null;
                const Icon = style.icon;
                return(
                <div key={idx} className={`flex items-center ${style.bg} lg:space-x-2 space-x-4  p-4  rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 group`}>
                <div className={`p-3 rounded-xl ${style.bg} group-hover:scale-110`}>
                <Icon className={`w-5 h-5 ${style.text}`} /> 
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{actv.user}</p>
                    <p className="text-white/60 text-sm">{actv.action}</p>
                </div>
                <div className="text-right">
                    <p className="text-white font-medium truncate">{actv.amount}</p>
                    <p className="text-white/60 text-sm">{actv.time}</p>
                </div>
            </div>
                )
            })}
            
        </div>
    </div>
  )
}

export default LiveActivity