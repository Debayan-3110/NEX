/**
 * NEXUS DASHBOARD INTERACTIVE APPLICATION ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. STATE MANAGEMENT & INITIAL DATA STORES
  // ==========================================

  let state = {
    theme: localStorage.getItem('nexus_theme') || 'light',
    period: 'monthly', // today, weekly, monthly, yearly
    chartType: 'line', // line or bar
    searchQuery: '',
    categoryFilter: 'all',
    sortColumn: 'name',
    sortOrder: 'asc',
    activeView: 'dashboard-view',
    integrations: [
      { id: 1, name: 'Stripe', category: 'Finance', icon: 'fa-brands fa-stripe', rate: 85, profit: 1250, active: true },
      { id: 2, name: 'PayPal', category: 'Finance', icon: 'fa-brands fa-paypal', rate: 65, profit: 940, active: true },
      { id: 3, name: 'Slack', category: 'Communication', icon: 'fa-brands fa-slack', rate: 45, profit: 420, active: true },
      { id: 4, name: 'Mailchimp', category: 'Marketing', icon: 'fa-solid fa-paper-plane', rate: 90, profit: 1800, active: true },
      { id: 5, name: 'Zapier', category: 'Productivity', icon: 'fa-solid fa-bolt', rate: 72, profit: 680, active: false },
      { id: 6, name: 'HubSpot', category: 'Marketing', icon: 'fa-brands fa-hubspot', rate: 58, profit: 1100, active: true }
    ],
    notifications: [
      { id: 1, text: 'New enterprise subscription ($2,400/yr)', time: '5m ago', read: false, icon: 'fa-circle-check' },
      { id: 2, text: 'Stripe API key renewed successfully', time: '1h ago', read: false, icon: 'fa-key' },
      { id: 3, text: 'Bounce rate decreased by 4.2% today', time: '3h ago', read: true, icon: 'fa-chart-line' },
      { id: 4, text: 'System backup completed', time: '1d ago', read: true, icon: 'fa-database' }
    ]
  };

  // Timeframe Data Sets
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

  // ==========================================
  // 2. CHART.JS INSTANCES INITIALIZATION
  // ==========================================

  let salesChartInstance = null;
  let subscriberChartInstance = null;
  let distributionChartInstance = null;

  function getThemeColors() {
    const isDark = state.theme === 'dark';
    return {
      textColor: isDark ? '#9ca3af' : '#64748b',
      gridColor: isDark ? 'rgba(255, 255, 255, 0.06)' : '#e2e8f0',
      cardBg: isDark ? '#1f2937' : '#ffffff'
    };
  }

  function initCharts() {
    const colors = getThemeColors();

    // 2.1 Sales Overview Chart
    const salesCtx = document.getElementById('salesOverviewChart').getContext('2d');
    const currentData = timeframeData[state.period];

    salesChartInstance = new Chart(salesCtx, {
      type: state.chartType,
      data: {
        labels: currentData.labels,
        datasets: [
          {
            label: 'Revenue ($)',
            data: currentData.salesData,
            borderColor: '#6c5ce7',
            backgroundColor: function(context) {
              const chart = context.chart;
              const {ctx, chartArea} = chart;
              if (!chartArea) return null;
              const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
              gradient.addColorStop(0, 'rgba(108, 92, 231, 0.4)');
              gradient.addColorStop(1, 'rgba(108, 92, 231, 0.0)');
              return gradient;
            },
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 7,
            pointBackgroundColor: '#6c5ce7'
          },
          {
            label: 'Orders Count',
            data: currentData.ordersData,
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: colors.textColor, font: { family: 'Plus Jakarta Sans', weight: '600' } }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: colors.cardBg,
            titleColor: colors.textColor,
            bodyColor: colors.textColor,
            borderColor: '#6c5ce7',
            borderWidth: 1,
            padding: 12,
            displayColors: true
          }
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor }
          },
          y: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor }
          }
        }
      }
    });

    // 2.2 Subscribers Weekly Chart
    const subCtx = document.getElementById('subscribersChart').getContext('2d');
    subscriberChartInstance = new Chart(subCtx, {
      type: 'bar',
      data: {
        labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
          label: 'New Subscribers',
          data: [120, 240, 410, 680, 390, 520, 480],
          backgroundColor: function(context) {
            const index = context.dataIndex;
            return index === 3 ? '#6c5ce7' : '#e2e8f0'; // highlight Peak Wednesday
          },
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: colors.textColor } },
          y: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor } }
        }
      }
    });

    // 2.3 Sales Channel Distribution Doughnut Chart
    const distCtx = document.getElementById('distributionChart').getContext('2d');
    distributionChartInstance = new Chart(distCtx, {
      type: 'doughnut',
      data: {
        labels: ['Website Direct', 'Mobile App', 'Referral & Other'],
        datasets: [{
          data: [58, 29, 13],
          backgroundColor: ['#6c5ce7', '#3b82f6', '#06b6d4'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        cutout: '72%'
      }
    });
  }

  function updateChartTheme() {
    const colors = getThemeColors();
    [salesChartInstance, subscriberChartInstance, distributionChartInstance].forEach(chart => {
      if (chart) {
        if (chart.options.scales?.x) chart.options.scales.x.ticks.color = colors.textColor;
        if (chart.options.scales?.y) chart.options.scales.y.ticks.color = colors.textColor;
        if (chart.options.plugins?.legend?.labels) chart.options.plugins.legend.labels.color = colors.textColor;
        chart.update();
      }
    });
  }

  // ==========================================
  // 3. KPI & TIMEFRAME CONTROLLER
  // ==========================================

  function updateDashboardMetrics(periodKey) {
    state.period = periodKey;
    const data = timeframeData[periodKey];

    // Animate KPI Numbers
    animateCounter('kpi-views', data.views);
    document.getElementById('views-trend').innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> ${data.viewsTrend}`;
    document.getElementById('kpi-revenue').innerText = data.revenue;
    document.getElementById('revenue-trend').innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> ${data.revenueTrend}`;
    document.getElementById('kpi-bounce').innerText = data.bounce;

    // Update Sales Chart
    if (salesChartInstance) {
      salesChartInstance.data.labels = data.labels;
      salesChartInstance.data.datasets[0].data = data.salesData;
      salesChartInstance.data.datasets[1].data = data.ordersData;
      salesChartInstance.update();
    }

    // Active button styling
    document.querySelectorAll('.time-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.period === periodKey);
    });

    showToast(`Dashboard updated to ${periodKey.toUpperCase()} overview`, 'info');
  }

  function animateCounter(elementId, targetValue) {
    const el = document.getElementById(elementId);
    let start = 0;
    const duration = 600;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = targetValue / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        el.innerText = targetValue.toLocaleString();
        clearInterval(timer);
      } else {
        el.innerText = Math.floor(start).toLocaleString();
      }
    }, stepTime);
  }

  // ==========================================
  // 4. INTEGRATIONS TABLE CRUD & FILTERING
  // ==========================================

  function renderIntegrationsTable() {
    const tbody = document.getElementById('integrations-tbody');
    const emptyState = document.getElementById('table-empty-state');
    tbody.innerHTML = '';

    // Filter Logic
    let filtered = state.integrations.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                            item.category.toLowerCase().includes(state.searchQuery.toLowerCase());
      const matchesCategory = state.categoryFilter === 'all' || item.category === state.categoryFilter;
      return matchesSearch && matchesCategory;
    });

    // Sort Logic
    filtered.sort((a, b) => {
      let valA = a[state.sortColumn];
      let valB = b[state.sortColumn];
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return state.sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return state.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');
    }

    filtered.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="app-info">
            <div class="app-icon"><i class="${item.icon}"></i></div>
            <strong>${item.name}</strong>
          </div>
        </td>
        <td><span class="badge badge-purple">${item.category}</span></td>
        <td>
          <div class="progress-bar-container">
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width: ${item.rate}%"></div>
            </div>
            <strong>${item.rate}%</strong>
          </div>
        </td>
        <td><strong>$${item.profit.toLocaleString()}</strong></td>
        <td>
          <label class="switch">
            <input type="checkbox" ${item.active ? 'checked' : ''} onchange="toggleIntegrationStatus(${item.id})">
            <span class="slider"></span>
          </label>
        </td>
        <td class="text-right">
          <button class="icon-btn-sm" onclick="deleteIntegration(${item.id})" title="Delete Integration">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Update count badge & info
    document.getElementById('integrations-count-badge').innerText = state.integrations.length;
    document.getElementById('table-info-text').innerText = `Showing 1 to ${filtered.length} of ${state.integrations.length} entries`;
  }

  window.toggleIntegrationStatus = function(id) {
    const item = state.integrations.find(i => i.id === id);
    if (item) {
      item.active = !item.active;
      showToast(`${item.name} status set to ${item.active ? 'Active' : 'Paused'}`, 'info');
    }
  };

  window.deleteIntegration = function(id) {
    const item = state.integrations.find(i => i.id === id);
    if (item && confirm(`Are you sure you want to remove ${item.name}?`)) {
      state.integrations = state.integrations.filter(i => i.id !== id);
      renderIntegrationsTable();
      showToast(`${item.name} removed successfully`, 'danger');
    }
  };

  // Add Modal logic
  window.openAddModal = function() {
    document.getElementById('add-integration-modal').classList.remove('hidden');
  };

  function closeModal() {
    document.getElementById('add-integration-modal').classList.add('hidden');
  }

  // ==========================================
  // 5. VIEW NAVIGATION & ROUTER
  // ==========================================

  function switchView(targetViewId) {
    state.activeView = targetViewId;

    document.querySelectorAll('.view-content').forEach(view => {
      view.classList.remove('active');
      view.classList.add('hidden');
    });

    const targetEl = document.getElementById(targetViewId) || document.getElementById('generic-view');
    targetEl.classList.remove('hidden');
    targetEl.classList.add('active');

    // Sync active sidebar links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.view === targetViewId);
    });

    // Close mobile drawer if open
    closeMobileSidebar();
  }

  // ==========================================
  // 6. NOTIFICATIONS & DROPDOWNS
  // ==========================================

  function renderNotifications() {
    const listEl = document.getElementById('notifications-list');
    const unreadDot = document.getElementById('unread-dot');
    listEl.innerHTML = '';

    const unreadCount = state.notifications.filter(n => !n.read).length;
    unreadDot.style.display = unreadCount > 0 ? 'block' : 'none';

    state.notifications.forEach(n => {
      const div = document.createElement('div');
      div.className = `notif-item ${n.read ? '' : 'unread'}`;
      div.innerHTML = `
        <div class="notif-icon"><i class="fa-solid ${n.icon}"></i></div>
        <div class="notif-content">
          <p>${n.text}</p>
          <span>${n.time}</span>
        </div>
      `;
      div.addEventListener('click', () => {
        n.read = true;
        renderNotifications();
      });
      listEl.appendChild(div);
    });
  }

  // ==========================================
  // 7. TOAST ALERT SYSTEM
  // ==========================================

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-circle-check';
    if (type === 'danger') icon = 'fa-triangle-exclamation';

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
  window.showToast = showToast;

  // ==========================================
  // 8. THEME TOGGLE CONTROLLER
  // ==========================================

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nexus_theme', theme);

    const icons = document.querySelectorAll('#theme-toggle i, #mobile-theme-toggle i');
    icons.forEach(icon => {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });

    updateChartTheme();
  }

  // ==========================================
  // 9. EVENT LISTENERS SETUP
  // ==========================================

  // Theme Toggles
  document.getElementById('theme-toggle').addEventListener('click', () => {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
    showToast(`Switched to ${state.theme} mode`, 'success');
  });

  document.getElementById('mobile-theme-toggle').addEventListener('click', () => {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  // Timeframe Pickers
  document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      updateDashboardMetrics(e.target.dataset.period);
    });
  });

  // Chart type segmented switch
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      const targetBtn = e.target.closest('.seg-btn');
      targetBtn.classList.add('active');
      state.chartType = targetBtn.dataset.chartType;

      if (salesChartInstance) {
        salesChartInstance.config.type = state.chartType;
        salesChartInstance.update();
      }
    });
  });

  // Refresh Chart Button
  document.getElementById('refresh-sales-chart')?.addEventListener('click', () => {
    salesChartInstance.update();
    showToast('Sales chart re-indexed', 'success');
  });

  // Global Search
  const searchInput = document.getElementById('global-search-input');
  const clearSearchBtn = document.getElementById('clear-search');

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle('hidden', state.searchQuery === '');
    renderIntegrationsTable();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    renderIntegrationsTable();
  });

  // Table Category Filter
  document.getElementById('category-filter').addEventListener('change', (e) => {
    state.categoryFilter = e.target.value;
    renderIntegrationsTable();
  });

  // Reset Filters Button
  document.getElementById('reset-filter-btn').addEventListener('click', () => {
    state.searchQuery = '';
    state.categoryFilter = 'all';
    searchInput.value = '';
    document.getElementById('category-filter').value = 'all';
    renderIntegrationsTable();
  });

  // Table Column Sort Headers
  document.querySelectorAll('th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      if (state.sortColumn === col) {
        state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortColumn = col;
        state.sortOrder = 'asc';
      }
      renderIntegrationsTable();
    });
  });

  // Navigation Links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.dataset.view;
      switchView(targetView);
    });
  });

  // Popover Toggles
  document.getElementById('notifications-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('notifications-dropdown').classList.toggle('show');
    document.getElementById('profile-dropdown').classList.remove('show');
  });

  document.getElementById('profile-trigger').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('profile-dropdown').classList.toggle('show');
    document.getElementById('notifications-dropdown').classList.remove('show');
  });

  document.addEventListener('click', () => {
    document.getElementById('notifications-dropdown').classList.remove('show');
    document.getElementById('profile-dropdown').classList.remove('show');
  });

  document.getElementById('mark-all-read-btn').addEventListener('click', () => {
    state.notifications.forEach(n => n.read = true);
    renderNotifications();
    showToast('All notifications marked as read', 'success');
  });

  // Modal Handlers
  document.getElementById('open-add-modal-btn').addEventListener('click', openAddModal);
  document.getElementById('close-modal-btn').addEventListener('click', closeModal);
  document.getElementById('cancel-modal-btn').addEventListener('click', closeModal);

  document.getElementById('add-integration-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('integration-name').value;
    const category = document.getElementById('integration-category').value;
    const profit = parseFloat(document.getElementById('integration-profit').value);
    const rate = parseInt(document.getElementById('integration-rate').value);

    const newIntegration = {
      id: Date.now(),
      name,
      category,
      icon: 'fa-solid fa-cube',
      rate,
      profit,
      active: true
    };

    state.integrations.unshift(newIntegration);
    renderIntegrationsTable();
    closeModal();
    showToast(`${name} added to integrations!`, 'success');
    e.target.reset();
  });

  // Mobile Drawer Toggle
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
  });

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
  }

  document.getElementById('close-sidebar-btn').addEventListener('click', closeMobileSidebar);
  backdrop.addEventListener('click', closeMobileSidebar);

  // Pro Upgrade Button
  document.getElementById('upgrade-btn').addEventListener('click', () => {
    showToast('Redirecting to Enterprise Checkout...', 'success');
  });

  // Logout Button
  document.getElementById('logout-btn').addEventListener('click', () => {
    showToast('Session ended. Logging out...', 'danger');
  });

  // ==========================================
  // 10. INITIALIZATION EXECUTION
  // ==========================================
  setTheme(state.theme);
  initCharts();
  renderIntegrationsTable();
  renderNotifications();

});