import React, { useState, useMemo } from 'react';
import { Plus, Trash2, ArrowUpDown, Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function IntegrationsTable({ 
  integrations, 
  setIntegrations, 
  searchQuery, 
  onOpenModal,
  addToast 
}) {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  // Memoized Filter & Sort
  const filteredAndSorted = useMemo(() => {
    let result = integrations.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    result.sort((a, b) => {
      let valA = a[sortConfig.key];
      let valB = b[sortConfig.key];

      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [integrations, searchQuery, categoryFilter, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const toggleStatus = (id) => {
    setIntegrations(prev => prev.map(item => {
      if (item.id === id) {
        const nextState = !item.active;
        addToast(`${item.name} status set to ${nextState ? 'Active' : 'Paused'}`, 'info');
        return { ...item, active: nextState };
      }
      return item;
    }));
  };

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to remove ${name}?`)) {
      setIntegrations(prev => prev.filter(item => item.id !== id));
      addToast(`${name} removed successfully`, 'danger');
    }
  };

  return (
    <div className="card-box table-card">
      <div className="table-toolbar">
        <div>
          <h3>Connected Integrations</h3>
          <p className="card-box-subtitle">Manage active payment & operational tools</p>
        </div>

        <div className="table-actions">
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)} 
            className="form-select"
          >
            <option value="all">All Categories</option>
            <option value="Finance">Finance</option>
            <option value="Communication">Communication</option>
            <option value="Productivity">Productivity</option>
            <option value="Marketing">Marketing</option>
          </select>

          <button className="btn btn-primary" onClick={onOpenModal}>
            <Plus size={16} /> Add Integration
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th className="sortable" onClick={() => handleSort('name')}>
                Application <ArrowUpDown size={12} />
              </th>
              <th className="sortable" onClick={() => handleSort('category')}>
                Category <ArrowUpDown size={12} />
              </th>
              <th className="sortable" onClick={() => handleSort('rate')}>
                Usage & Efficiency <ArrowUpDown size={12} />
              </th>
              <th className="sortable" onClick={() => handleSort('profit')}>
                Profit Contribution <ArrowUpDown size={12} />
              </th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map(item => (
              <tr key={item.id}>
                <td>
                  <div className="app-info">
                    <div className="app-icon"><i className={item.icon} /></div>
                    <strong>{item.name}</strong>
                  </div>
                </td>
                <td><span className="badge badge-purple">{item.category}</span></td>
                <td>
                  <div className="progress-bar-container">
                    <div className="progress-bar-bg">
                      <div className="progress-bar-fill" style={{ width: `${item.rate}%` }} />
                    </div>
                    <strong>{item.rate}%</strong>
                  </div>
                </td>
                <td><strong>${item.profit.toLocaleString()}</strong></td>
                <td>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={item.active} 
                      onChange={() => toggleStatus(item.id)} 
                    />
                    <span className="slider" />
                  </label>
                </td>
                <td className="text-right">
                  <button 
                    className="icon-btn-sm" 
                    onClick={() => handleDelete(item.id, item.name)} 
                    title="Delete Integration"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSorted.length === 0 && (
        <div className="empty-state">
          <Search size={36} style={{ margin: '0 auto 12px auto', color: '#94a3b8' }} />
          <h4>No integrations found</h4>
          <p>Try adjusting your search query or category filters.</p>
          <button 
            className="btn btn-secondary btn-sm" 
            onClick={() => setCategoryFilter('all')}
          >
            Reset Filters
          </button>
        </div>
      )}

      <div className="table-footer">
        <span>Showing 1 to {filteredAndSorted.length} of {integrations.length} entries</span>
        <div className="pagination-controls">
          <button className="btn btn-secondary btn-icon-only" disabled><ChevronLeft size={16} /></button>
          <span className="page-num">1</span>
          <button className="btn btn-secondary btn-icon-only" disabled><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}
