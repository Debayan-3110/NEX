import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export default function DistributionChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#9ca3af' : '#64748b';
  const tooltipBg = isDark ? '#1f2937' : '#ffffff';

  const data = [
    { name: 'Website Direct', value: 24374.82, percent: '58%', color: '#6c5ce7', dotClass: 'dot-purple' },
    { name: 'Mobile App', value: 12241.60, percent: '29%', color: '#3b82f6', dotClass: 'dot-blue' },
    { name: 'Referral & Other', value: 5747.53, percent: '13%', color: '#06b6d4', dotClass: 'dot-cyan' }
  ];

  return (
    <div className="card-box distribution-card">
      <div className="card-box-header">
        <div>
          <h3>Sales Channel Breakdown</h3>
          <p className="card-box-subtitle">Revenue generation by source</p>
        </div>
      </div>

      <div style={{ width: '100%', height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={55}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: tooltipBg, borderRadius: 8, borderColor: '#6c5ce7', color: textColor }}
              formatter={(val) => `$${val.toLocaleString()}`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="channel-list">
        {data.map((item, i) => (
          <div key={i} className="channel-item">
            <div className="channel-label">
              <span className={`dot ${item.dotClass}`} /> {item.name}
            </div>
            <strong>${item.value.toLocaleString()} ({item.percent})</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
