import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, ReferenceDot, Tooltip } from 'recharts';

export default function StatCard({ 
  title = "", 
  amount = 0, 
  change = "", 
  icon, 
  showGraph = false, 
  graphData = [], 
  updateTime = "30m ago" 
}) {
  
  // Track active coordinates, text labels, and dynamic pixel positions
  const [activeDot, setActiveDot] = useState({ x: 0, y: 0, pct: "", pixelX: null });

  // Sync state cleanly when backend endpoints hydrate from db.json
  useEffect(() => {
    if (showGraph && graphData && graphData.length > 0) {
      const finalIndex = graphData.length - 1;
      setActiveDot({
        x: finalIndex,
        y: graphData[finalIndex].value,
        pct: graphData[finalIndex].percentage || change,
        pixelX: null // Keeps it unset until Recharts exposes real container dimensions
      });
    }
  }, [graphData, showGraph, change]);

  // Track cursor glide coordinates to position both the dot AND the tooltip bubble
  const handleMouseMove = (state) => {
    if (state && state.activeTooltipIndex !== undefined && graphData && graphData[state.activeTooltipIndex]) {
      const activePoint = graphData[state.activeTooltipIndex];
      
      setActiveDot({
        x: state.activeTooltipIndex, 
        y: activePoint.value,
        pct: activePoint.percentage,
        pixelX: state.activeCoordinate ? state.activeCoordinate.x : null
      });
    }
  };

  // Safely restore default right-end tracking anchor states when cursor exits bounding frame
  const handleMouseLeave = () => {
    if (graphData && graphData.length > 0) {
      const finalIndex = graphData.length - 1;
      setActiveDot({
        x: finalIndex,
        y: graphData[finalIndex].value,
        pct: graphData[finalIndex].percentage || change,
        pixelX: null
      });
    }
  };

  const InvisibleTooltip = () => null;

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col relative min-h-[145px] justify-between w-full overflow-visible">
      
      {/* Top Header Layer */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#06372B] text-[#5CE196] rounded-xl flex items-center justify-center shadow-xs">
            {icon}
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {title}
          </span>
        </div>
        <span className="text-slate-300 text-xs font-bold cursor-pointer hover:text-slate-500">
          ↗
        </span>
      </div>

      {/* Middle Graph Layer */}
      {showGraph && graphData && graphData.length > 0 && (
        <div className="w-full h-11 my-1 relative overflow-visible flex flex-col justify-end">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={graphData} 
              margin={{ top: 5, bottom: 5, left: 10, right: 15 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <Tooltip content={<InvisibleTooltip />} cursor={false} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#A2B1A9" 
                strokeWidth={2} 
                dot={false} 
                isAnimationActive={false}
              />
              
              <ReferenceDot 
                key={`dot-${activeDot.x}-${activeDot.y}`}
                x={activeDot.x} 
                y={activeDot.y} 
                r={4} 
                fill="white" 
                stroke="#06372B" 
                strokeWidth={3} 
                isFront={true}
              />
            </LineChart>
          </ResponsiveContainer>
          
          {/* FIX: Tooltip style logic now checks if pixelX is null. 
              If it is null (like on a fresh refresh), it applies standard CSS positioning 
              to right-align cleanly right under the last line node marker point! */}
          <div 
            className="absolute bg-[#64748B] text-white font-extrabold text-[9px] px-1.5 py-0.5 rounded-md shadow-xs pointer-events-none transition-all duration-75 ease-out whitespace-nowrap z-30"
            style={activeDot.pixelX === null ? {
              right: '12px',
              bottom: '-12px'
            } : { 
              left: `${activeDot.pixelX}px`,
              transform: 'translateX(-50%)', 
              bottom: '-12px' 
            }}
          >
            {activeDot.pct}
          </div>
        </div>
      )}

      {/* Bottom Content Layer */}
      <div className="flex items-baseline gap-2 mt-2">
        <h3 className="text-2xl font-black text-[#1E2640] tracking-tight">
          ${amount?.toLocaleString()}
        </h3>
        
        {!showGraph && (
          <span className="text-[10px] font-semibold text-slate-400">
            Updated {updateTime}
          </span>
        )}
      </div>

      {/* Status Pill Indicator Row */}
      {!showGraph && change && (
        <div className="mt-2">
          <span className="inline-flex items-center text-[10px] font-extrabold text-[#06372B] bg-[#EBF5F1] px-2 py-0.5 rounded-md">
            {change.split(" Than")[0]}
            <span className="text-slate-400 font-medium ml-1">
              Than last Month
            </span>
          </span>
        </div>
      )}

    </div>
  );
}