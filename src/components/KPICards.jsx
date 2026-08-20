import React from 'react';
import { Eye, DollarSign, CornerDownLeft, UserPlus, TrendingUp, TrendingDown } from 'lucide-react';

export default function KPICards({ data }) {
  const cards = [
    {
      id: 'views',
      title: 'Total Page Views',
      value: data.views.toLocaleString(),
      trend: data.viewsTrend,
      isUp: true,
      icon: Eye,
      iconClass: 'icon-purple',
      subtext: 'vs last period'
    },
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: data.revenue,
      trend: data.revenueTrend,
      isUp: true,
      icon: DollarSign,
      iconClass: 'icon-green',
      subtext: 'Target: $50,000',
      hasProgress: true,
      progress: 84
    },
    {
      id: 'bounce',
      title: 'Bounce Rate',
      value: data.bounce,
      trend: '-4.2%',
      isUp: false,
      icon: CornerDownLeft,
      iconClass: 'icon-orange',
      subtext: 'Optimal range (< 40%)',
      hasBadge: true
    },
    {
      id: 'subscribers',
      title: 'Active Subscribers',
      value: data.subscribers.toLocaleString(),
      trend: '+12.5%',
      isUp: true,
      icon: UserPlus,
      iconClass: 'icon-blue',
      subtext: '+142 new this week'
    }
  ];

  return (
    <section className="cards-grid">
      {cards.map(card => {
        const Icon = card.icon;
        return (
          <div key={card.id} className="kpi-card">
            <div className="kpi-head">
              <div className={`kpi-icon ${card.iconClass}`}>
                <Icon size={20} />
              </div>
              <span className={`trend-badge ${card.isUp ? 'trend-up' : 'trend-down'}`}>
                {card.isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {card.trend}
              </span>
            </div>
            <div className="kpi-body">
              <p className="kpi-title">{card.title}</p>
              <h2 className="kpi-value">{card.value}</h2>
            </div>
            <div className="kpi-footer">
              <span className="subtext">{card.subtext}</span>
              {card.hasProgress && (
                <div className="mini-progress">
                  <div className="mini-progress-fill" style={{ width: `${card.progress}%` }} />
                </div>
              )}
              {card.hasBadge && (
                <span className="status-pill status-success">Healthy</span>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
