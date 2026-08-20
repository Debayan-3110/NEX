import React, { useState } from 'react';
import { Search, X, Moon, Sun, Bell, ChevronDown, User, CreditCard, Shield, LogOut, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Topbar({ searchQuery, setSearchQuery, notifications, setNotifications, addToast }) {
  const { theme, toggleTheme } = useTheme();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'success');
  };

  return (
    <header className="topbar">
      {/* Search Input */}
      <div className="search-box">
        <Search className="search-icon" size={16} />
        <input 
          type="text" 
          placeholder="Search integrations, metrics, reports..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery('')}>
            <X size={16} />
          </button>
        )}
      </div>

      {/* Topbar Right Actions */}
      <div className="topbar-actions">
        {/* Theme Toggle Button */}
        <button 
          className="icon-btn" 
          onClick={() => {
            toggleTheme();
            addToast(`Switched to ${theme === 'light' ? 'dark' : 'light'} mode`, 'info');
          }}
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications Dropdown */}
        <div className="popover-wrapper">
          <button 
            className="icon-btn popover-trigger" 
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsProfileOpen(false);
            }}
            title="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="notification-badge" />}
          </button>

          {isNotifOpen && (
            <div className="dropdown-menu notifications-menu show">
              <div className="dropdown-header">
                <h4>Notifications</h4>
                <button className="text-btn" onClick={markAllAsRead}>Mark all read</button>
              </div>
              <div className="notifications-list">
                {notifications.map(n => (
                  <div 
                    key={n.id} 
                    className={`notif-item ${n.read ? '' : 'unread'}`}
                    onClick={() => {
                      setNotifications(prev => prev.map(item => item.id === n.id ? { ...item, read: true } : item));
                    }}
                  >
                    <div className="notif-icon">
                      <CheckCircle size={16} />
                    </div>
                    <div className="notif-content">
                      <p>{n.text}</p>
                      <span>{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="dropdown-footer">
                <a href="#notifications" onClick={(e) => e.preventDefault()}>View all updates</a>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="popover-wrapper">
          <div 
            className="profile-trigger popover-trigger"
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
          >
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
              alt="User Avatar" 
              className="avatar"
            />
            <div className="profile-info">
              <span className="user-name">Young Alaska</span>
              <span className="user-role">Business Admin</span>
            </div>
            <ChevronDown size={14} className="dropdown-arrow" />
          </div>

          {isProfileOpen && (
            <div className="dropdown-menu profile-menu show">
              <div className="profile-header">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                  alt="User Avatar" 
                  className="avatar-lg"
                />
                <div>
                  <strong>Young Alaska</strong>
                  <p>young.alaska@nexus.io</p>
                </div>
              </div>
              <div className="dropdown-divider" />
              <button className="dropdown-item"><User size={16} /> Account Settings</button>
              <button className="dropdown-item"><CreditCard size={16} /> Billing & Plans</button>
              <button className="dropdown-item"><Shield size={16} /> Security & Logs</button>
              <div className="dropdown-divider" />
              <button className="dropdown-item danger-item" onClick={() => addToast('Logged out session', 'danger')}>
                <LogOut size={16} /> Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
