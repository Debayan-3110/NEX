import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { LineChart as LineIcon, BarChart3 as BarIcon, RotateCw } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function SalesChart({ data, onRefresh }) {
  const { theme } = useTheme();
  const [chartType, setChartType] = useState('line'); // line or bar

  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : '#e2e8f0';
  const textColor = isDark ? '#9ca3af' : '#64748b';
  const tooltipBg = isDark ? '#1f2937' : '#ffffff';

  // Format data for Recharts
  const formattedData = data.labels.map((label, index) => ({
    name: label,
    Revenue: data.salesData[index],
    Orders: data.ordersData[index]
  }));

  return (
    <div className="chart-card large-chart">
      <div className="chart-header">
        <div>
          <h3>Sales & Revenue Analytics</h3>
          <p className="chart-subtitle">Track revenue growth and order metrics over time</p>
        </div>
        <div className="chart-controls">
          <div className="segmented-control">
            <button 
              className={`seg-btn ${chartType === 'line' ? 'active' : ''}`}
              onClick={() => setChartType('line')}
            >
              <LineIcon size={14} /> Line
            </button>
            <button 
              className={`seg-btn ${chartType === 'bar' ? 'active' : ''}`}
              onClick={() => setChartType('bar')}
            >
              <BarIcon size={14} /> Bar
            </button>
          </div>
          <button className="icon-btn-sm" onClick={onRefresh} title="Refresh Data">
            <RotateCw size={14} />
          </button>
        </div>
      </div>

      <div className="canvas-container" style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <AreaChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6c5ce7" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6c5ce7" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" stroke={textColor} tick={{ fontSize: 12 }} />
              <YAxis stroke={textColor} tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderRadius: 12, borderColor: '#6c5ce7', color: textColor }}
              />
              <Legend wrapperStyle={{ color: textColor }} />
              <Area type="monotone" dataKey="Revenue" stroke="#6c5ce7" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              <Area type="monotone" dataKey="Orders" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorOrders)" />
            </AreaChart>
          ) : (
            <BarChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" stroke={textColor} tick={{ fontSize: 12 }} />
              <YAxis stroke={textColor} tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderRadius: 12, borderColor: '#6c5ce7', color: textColor }}
              />
              <Legend wrapperStyle={{ color: textColor }} />
              <Bar dataKey="Revenue" fill="#6c5ce7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Orders" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
