import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Bookmark } from 'lucide-react';

export default function SavingHistoryChart({ data = [] }) {
  // Mock data with realistic value spreads to maximize bar height
  const fallbackData = [
    { name: 'Jan', value: 20 },
    { name: 'Feb', value: 32 },
    { name: 'May', value: 36 },
    { name: 'Jun', value: 55 }, 
    { name: 'Aug', value: 34 },
    { name: 'Nov', value: 42 },
    { name: 'Dec', value: 24 }
  ];

  const activeData = data.length > 0 ? data : fallbackData;

  // Track the hovered bar index (defaults to index 3 / June)
  const [hoveredIndex, setHoveredIndex] = useState(3);
  
  // Track the precise horizontal X coordinate of the active tooltip pill
  const [tooltipX, setTooltipX] = useState(165);

  // Track when the user moves their cursor over a bar group
  const handleMouseMove = (state) => {
    if (state && state.activeTooltipIndex !== undefined) {
      setHoveredIndex(state.activeTooltipIndex);
      
      // Extract the dynamic geometric coordinate from Recharts internal state
      if (state.activeCoordinate) {
        setTooltipX(state.activeCoordinate.x - 32); // Centers the pill directly over the chunky bar
      }
    }
  };

  // Custom Tooltip Pill matching your exactly requested layout
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#5CE196] text-[#06372B] font-black text-[11px] px-2.5 py-1.5 rounded-xl shadow-md flex items-center gap-1 border border-[#4CD085] transition-all duration-150">
          <span>↑ ${payload[0].value * 100}</span>
        </div>
      );
    }
    return null;
  };

   return (
    <div className="w-full h-full flex flex-col justify-between min-h-[270px]">
      
      {/* Card Header Panel */}
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#06372B] text-[#5CE196] rounded-xl flex items-center justify-center shadow-sm">
            <Bookmark size={16} />
          </div>
          <h2 className="text-[15px] font-semibold text-[#5A6A65]">Saving History</h2>
        </div>
        <span className="text-[#A2B1A9] text-sm font-bold cursor-pointer hover:text-slate-600">↗</span>
      </div>

      {/* Chart Container wrapper */}
      <div className="w-full flex items-end pt-2 relative">
        {/* Increased the chart height from 190 to 220 to make the bars physically taller */}
        <ResponsiveContainer width="100%" height={220}>
          <BarChart 
            data={activeData} 
            margin={{ top: 35, right: 5, left: 5, bottom: 0 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              // Optional fallback: return to June highlight when the mouse exits the card
              setHoveredIndex(3);
              setTooltipX(165);
            }}
          >
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 600 }} 
            />
            
            {/* Tweaked domain ceiling down slightly to force the bars to stretch to maximum top heights */}
            <YAxis hide={true} domain={[0, 'dataMax + 4']} />
            
            <Tooltip 
              content={<CustomTooltip />} 
              position={{ x: tooltipX, y: -8 }} 
              cursor={false} // Keeps the default large grey shadow square from rendering
              active={true}
            />
            
            <Bar 
              dataKey="value" 
              radius={[14, 14, 14, 14]} 
              barSize={32}
            >
              {activeData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  // Dynamically checks which index is hovered and swaps color to mint green instantly
                  fill={index === hoveredIndex ? '#5CE196' : '#A2B1A9'} 
                  opacity={index === hoveredIndex ? 1 : 0.65}
                  className="transition-all duration-200 ease-out"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  ); 
}