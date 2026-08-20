import React from 'react';
import { 
  Home, 
  BarChart2, 
  Layers, 
  Users, 
  FileText, 
  Bot, 
  Settings, 
  HelpCircle, 
  Rocket, 
  X,
  Zap
} from 'lucide-react';

export default function Sidebar({ activeView, setActiveView, isMobileOpen, setIsMobileOpen, integrationCount }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, section: 'MAIN MENU' },
    { id: 'analytics', label: 'Analytics', icon: BarChart2, section: 'MAIN MENU', badge: 'Live', badgeClass: 'badge-purple' },
    { id: 'integrations', label: 'Integrations', icon: Layers, section: 'MAIN MENU', badge: integrationCount, badgeClass: 'badge-pill' },
    { id: 'customers', label: 'Customers', icon: Users, section: 'MAIN MENU' },
    
    { id: 'invoices', label: 'Invoices', icon: FileText, section: 'MANAGEMENT' },
    { id: 'automation', label: 'Automation', icon: Bot, section: 'MANAGEMENT' },
    
    { id: 'settings', label: 'Settings', icon: Settings, section: 'PREFERENCES' },
    { id: 'help', label: 'Help & Support', icon: HelpCircle, section: 'PREFERENCES' }
  ];

  let currentSection = '';

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`sidebar-backdrop ${isMobileOpen ? 'show' : ''}`}
        onClick={() => setIsMobileOpen(false)}
      />

      <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-logo"><Zap size={20} /></div>
            <h2>Nexus</h2>
          </div>
          <button className="close-sidebar-btn" onClick={() => setIsMobileOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => {
            const showSection = item.section !== currentSection;
            if (showSection) currentSection = item.section;
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <React.Fragment key={item.id}>
                {showSection && <div className="nav-section">{item.section}</div>}
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveView(item.id);
                    setIsMobileOpen(false);
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`badge ${item.badgeClass}`}>{item.badge}</span>
                  )}
                </a>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Pro Banner */}
        <div className="sidebar-card">
          <div className="card-icon"><Rocket size={20} /></div>
          <h4>Upgrade to Pro</h4>
          <p>Get unlimited analytics & custom API integrations.</p>
          <button className="btn btn-primary btn-sm" style={{ width: '100%' }}>
            Upgrade Now
          </button>
        </div>
      </aside>
    </>
  );
}
