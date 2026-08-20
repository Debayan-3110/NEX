import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import KPICards from './components/KPICards';
import SalesChart from './components/Charts/SalesChart';
import SubscribersChart from './components/Charts/SubscribersChart';
import DistributionChart from './components/Charts/DistributionChart';
import IntegrationsTable from './components/IntegrationsTable';
import AddIntegrationModal from './components/AddIntegrationModal';
import Toast from './components/Toast';
import { Menu, Moon, Sun, Zap, PieChart, Plus, FolderOpen } from 'lucide-react';
import { useTheme } from './context/ThemeContext';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [period, setPeriod] = useState('monthly');
  const [toasts, setToasts] = useState([]);

  // Dashboard Data Datasets
  const timeframeData = {
    today: {
      views: 1420,
      viewsTrend: '+8.2%',
      revenue: '$1,850.00',
      revenueTrend: '+12.1%',
      bounce: '31.5%',
      subscribers: 2840,
      labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
      salesData: [120, 90, 450, 680, 890, 520],
      ordersData: [15, 10, 52, 74, 91, 60]
    },
    weekly: {
      views: 4890,
      viewsTrend: '+11.4%',
      revenue: '$12,480.50',
      revenueTrend: '+19.3%',
      bounce: '33.8%',
      subscribers: 2840,
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      salesData: [1200, 1900, 3000, 2400, 2900, 1500, 2100],
      ordersData: [140, 210, 310, 260, 295, 180, 220]
    },
    monthly: {
      views: 12450,
      viewsTrend: '+15.8%',
      revenue: '$42,363.95',
      revenueTrend: '+28.4%',
      bounce: '34.2%',
      subscribers: 2840,
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      salesData: [2400, 3200, 4500, 3800, 5100, 4800, 6200, 7100, 6800, 8200, 9500, 11200],
      ordersData: [240, 310, 420, 390, 500, 470, 610, 700, 670, 810, 920, 1050]
    },
    yearly: {
      views: 148900,
      viewsTrend: '+34.1%',
      revenue: '$512,800.00',
      revenueTrend: '+42.6%',
      bounce: '29.1%',
      subscribers: 2840,
      labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
      salesData: [85000, 140000, 220000, 340000, 450000, 512800],
      ordersData: [8500, 14200, 21900, 33500, 44800, 51000]
    }
  };

  const [integrations, setIntegrations] = useState([
    { id: 1, name: 'Stripe', category: 'Finance', icon: 'fa-brands fa-stripe', rate: 85, profit: 1250, active: true },
    { id: 2, name: 'PayPal', category: 'Finance', icon: 'fa-brands fa-paypal', rate: 65, profit: 940, active: true },
    { id: 3, name: 'Slack', category: 'Communication', icon: 'fa-brands fa-slack', rate: 45, profit: 420, active: true },
    { id: 4, name: 'Mailchimp', category: 'Marketing', icon: 'fa-solid fa-paper-plane', rate: 90, profit: 1800, active: true },
    { id: 5, name: 'Zapier', category: 'Productivity', icon: 'fa-solid fa-bolt', rate: 72, profit: 680, active: false },
    { id: 6, name: 'HubSpot', category: 'Marketing', icon: 'fa-brands fa-hubspot', rate: 58, profit: 1100, active: true }
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New enterprise subscription ($2,400/yr)', time: '5m ago', read: false },
    { id: 2, text: 'Stripe API key renewed successfully', time: '1h ago', read: false },
    { id: 3, text: 'Bounce rate decreased by 4.2% today', time: '3h ago', read: true },
    { id: 4, text: 'System backup completed', time: '1d ago', read: true }
  ]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const handlePeriodChange = (p) => {
    setPeriod(p);
    addToast(`Updated timeframe to ${p.toUpperCase()}`, 'info');
  };

  return (
    <div className="dashboard">
      <Toast toasts={toasts} />

      {/* Mobile Top Header */}
      <div className="mobile-nav">
        <button className="icon-btn" onClick={() => setIsMobileOpen(true)}>
          <Menu size={20} />
        </button>
        <div className="brand">
          <div className="brand-logo"><Zap size={18} /></div>
          <span>Nexus</span>
        </div>
        <button className="icon-btn" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        integrationCount={integrations.length}
      />

      <main className="main-content">
        <Topbar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
          addToast={addToast}
        />

        {/* Dashboard View */}
        {activeView === 'dashboard' && (
          <div className="view-content active">
            <div className="page-header">
              <div>
                <h1 className="page-title">Overview Dashboard</h1>
                <p className="page-subtitle">Welcome back, Young! Here's your real-time SaaS performance overview.</p>
              </div>

              <div className="timeframe-picker">
                <span className="timeframe-label">Period:</span>
                <div className="btn-group">
                  {['today', 'weekly', 'monthly', 'yearly'].map(p => (
                    <button 
                      key={p} 
                      className={`time-btn ${period === p ? 'active' : ''}`}
                      onClick={() => handlePeriodChange(p)}
                    >
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <KPICards data={timeframeData[period]} />

            <section className="charts-grid">
              <SalesChart 
                data={timeframeData[period]} 
                onRefresh={() => addToast('Chart refreshed', 'success')} 
              />
              <SubscribersChart />
            </section>

            <section className="bottom-grid">
              <DistributionChart />
              <IntegrationsTable 
                integrations={integrations}
                setIntegrations={setIntegrations}
                searchQuery={searchQuery}
                onOpenModal={() => setIsModalOpen(true)}
                addToast={addToast}
              />
            </section>
          </div>
        )}

        {/* Analytics View */}
        {activeView === 'analytics' && (
          <div className="view-content active">
            <div className="page-header">
              <div>
                <h1 className="page-title">Advanced Analytics</h1>
                <p className="page-subtitle">Deep dive into user conversion funnels and churn metrics.</p>
              </div>
            </div>
            <div className="placeholder-card">
              <PieChart className="placeholder-icon" size={48} />
              <h3>Detailed Funnel & Conversion Analytics</h3>
              <p>Analytics datasets are updated live. Select custom date ranges for granular segmentation.</p>
              <button className="btn btn-primary" onClick={() => setActiveView('dashboard')}>
                Return to Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Integrations View */}
        {activeView === 'integrations' && (
          <div className="view-content active">
            <div className="page-header">
              <div>
                <h1 className="page-title">App Marketplace & Integrations</h1>
                <p className="page-subtitle">Connect your favorite third-party services to automate workflows.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                <Plus size={16} /> New Integration
              </button>
            </div>
            <div className="integrations-grid">
              {integrations.map(item => (
                <div key={item.id} className="market-card">
                  <div className="app-info" style={{ marginBottom: 16 }}>
                    <div className="app-icon"><i className={item.icon} /></div>
                    <div>
                      <strong>{item.name}</strong>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.category}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-purple">Rate: {item.rate}%</span>
                    <button className="btn btn-secondary btn-sm">Configure</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Generic Other Views */}
        {['customers', 'invoices', 'automation', 'settings', 'help'].includes(activeView) && (
          <div className="view-content active">
            <div className="page-header">
              <h1 className="page-title">{activeView.charAt(0).toUpperCase() + activeView.slice(1)} Workspace</h1>
            </div>
            <div className="placeholder-card">
              <FolderOpen className="placeholder-icon" size={48} />
              <h3>{activeView.toUpperCase()} Portal</h3>
              <p>Workspace data is automatically synchronized for this account.</p>
              <button className="btn btn-primary" onClick={() => setActiveView('dashboard')}>
                Back to Dashboard
              </button>
            </div>
          </div>
        )}
      </main>

      <AddIntegrationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={(newInt) => setIntegrations(prev => [newInt, ...prev])}
        addToast={addToast}
      />
    </div>
  );
}
