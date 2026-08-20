import React, { useState } from 'react';
import { X, CheckCircle, PlusCircle } from 'lucide-react';

export default function AddIntegrationModal({ isOpen, onClose, onAdd, addToast }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Finance');
  const [profit, setProfit] = useState('');
  const [rate, setRate] = useState(50);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !profit) return;

    const newIntegration = {
      id: Date.now(),
      name,
      category,
      icon: 'fa-solid fa-cube',
      rate: parseInt(rate, 10),
      profit: parseFloat(profit),
      active: true
    };

    onAdd(newIntegration);
    addToast(`${name} added to connected integrations!`, 'success');
    onClose();
    setName('');
    setProfit('');
    setRate(50);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <div className="modal-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PlusCircle size={20} color="#6c5ce7" /> Add New Integration
          </h3>
          <button className="close-modal-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>Application Name <span className="required">*</span></label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. HubSpot, Zapier, Shopify" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Category <span class="required">*</span></label>
              <select 
                className="form-control" 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Finance">Finance</option>
                <option value="Communication">Communication</option>
                <option value="Productivity">Productivity</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>

            <div className="form-group">
              <label>Estimated Monthly Profit ($) <span className="required">*</span></label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="e.g. 850" 
                value={profit} 
                onChange={(e) => setProfit(e.target.value)} 
                min="0" 
                required 
              />
            </div>

            <div className="form-group">
              <label>Usage Efficiency Rate (%)</label>
              <input 
                type="range" 
                min="5" 
                max="100" 
                value={rate} 
                onChange={(e) => setRate(e.target.value)} 
                className="form-range" 
              />
              <div className="range-display">
                Current value: <strong>{rate}%</strong>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle size={16} /> Add Integration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
