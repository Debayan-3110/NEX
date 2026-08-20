import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export default function SubscribersChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#9ca3af' : '#64748b';
  const tooltipBg = isDark ? '#1f2937' : '#ffffff';

  const data = [
    { day: 'Sun', count: 120 },
    { day: 'Mon', count: 240 },
    { day: 'Tue', count: 410 },
    { day: 'Wed', count: 680 },
    { day: 'Thu', count: 390 },
    { day: 'Fri', count: 520 },
    { day: 'Sat', count: 480 }
  ];

  return (
    <div className="chart-card small-chart">
      <div className="chart-header">
        <div>
          <h3>Subscribers Activity</h3>
          <p className="chart-subtitle">Weekly signup distribution</p>
        </div>
        <span className="badge badge-blue">Live</span>
      </div>

      <div className="canvas-container" style={{ width: '100%', height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <XAxis dataKey="day" stroke={textColor} tick={{ fontSize: 11 }} />
            <YAxis stroke={textColor} tick={{ fontSize: 11 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: tooltipBg, borderRadius: 8, borderColor: '#3b82f6', color: textColor }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 3 ? '#6c5ce7' : (isDark ? '#374151' : '#cbd5e1')} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-summary">
        <div className="summary-item">
          <span className="summary-label">Peak Day</span>
          <strong className="summary-val">Wednesday</strong>
        </div>
        <div className="summary-item">
          <span className="summary-label">Avg. Daily</span>
          <strong className="summary-val">405 subs</strong>
        </div>
      </div>
    </div>
  );
}
