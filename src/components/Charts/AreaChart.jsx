import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AreaChartComp = React.memo(({ data }) => {
  // Custom tooltip content
  const customTooltip = ({ payload, label }) => {
    if (!payload || payload.length === 0) return null;

    const { value } = payload[0].payload;

    return (
      <div style={{
        backgroundColor: 'rgba(0, 0, 0, 0.7)', // Dark background with transparency
        borderRadius: '4px',
        padding: '10px',
        color: 'white',
        fontSize: '14px',
        fontWeight: 'bold',
      }}>
        <p>Date: {new Date(label).toLocaleString()}</p>
        <p>Value: {Number(value)?.toFixed(2)}</p>
      </div>
    );
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
             <defs>
      <linearGradient id="colorUv" x1="1" y1="1" x2="0" y2="0">
        <stop offset="30%" stopColor="#33CA01" stopOpacity={0.5} />
        <stop offset="95%" stopColor="#151515" stopOpacity={0.5} />
      </linearGradient>
    </defs>
          <CartesianGrid strokeDasharray="0 3" />
          {/* Hide X and Y axis values */}
          <XAxis dataKey="date" hide />
          <YAxis hide />
          <Tooltip content={customTooltip} />
          {/* Set Area fill and stroke color */}
          <Area
            type="monotone"
            dataKey="value"
            stroke="rgba(47, 176, 3, 0.5)" // Stroke color
            fill="url(#colorUv)" // Fill color
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

// Assign a display name to the memoized component
AreaChartComp.displayName = 'AreaChartComp';

export default AreaChartComp;
