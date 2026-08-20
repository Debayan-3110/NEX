# 🚀 NEX - Nexus SaaS Analytics Dashboard

A modern, responsive, and feature-rich **SaaS Analytics Dashboard** built with **React**, **Vite**, **Recharts**, and **Lucide React**. NEX provides real-time data visualisations, subscriber growth metrics, distribution charts, integration management, and seamless Dark/Light theme switching.

![NEX Dashboard Banner](https://raw.githubusercontent.com/Debayan-3110/NEX/main/assets/index-BUWrGMw1.css)

🌐 **Live Demo**: [https://debayan-3110.github.io/NEX/](https://debayan-3110.github.io/NEX/)

---

## ✨ Features

- 📊 **Interactive Analytics Charts**: Built with `Recharts` for smooth data visualisations (Sales Overview, Subscriber Growth, Distribution breakdown).
- 🌓 **Dynamic Dark / Light Mode**: Instant theme switching powered by React Context API and CSS variables.
- ⚡ **Lightning Fast Performance**: Powered by Vite and React 18.
- 🧩 **Integrations Management**: Interactive table with status badges and modal dialog to add new integrations.
- 📱 **Fully Responsive Layout**: Seamless UI experience across desktop, tablet, and mobile displays.
- 🔔 **Toast Notification System**: Instant feedback for user actions.

---

## 🛠️ Tech Stack

| Technology | Description |
| :--- | :--- |
| **React 18** | UI Library |
| **Vite** | Modern Front-end Build Tool |
| **Recharts** | Composible Charting Library |
| **Lucide React** | Modern Vector Icons |
| **Vanilla CSS** | Modern CSS with Custom Properties (Variables) |
| **gh-pages** | Automated GitHub Pages Deployment |

---

## 📁 Project Structure

```
Dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Charts/
│   │   │   ├── DistributionChart.jsx
│   │   │   ├── SalesChart.jsx
│   │   │   └── SubscribersChart.jsx
│   │   ├── AddIntegrationModal.jsx
│   │   ├── IntegrationsTable.jsx
│   │   ├── KPICards.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Toast.jsx
│   │   └── Topbar.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── style.css
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v16 or higher) and npm installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Debayan-3110/NEX.git
   cd NEX
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser to view the app.

---

## 📦 Scripts

- `npm run dev` - Launches the local Vite development server on port 3000.
- `npm run build` - Builds the application for production into the `dist/` directory.
- `npm run preview` - Locally previews the production build.
- `npm run deploy` - Builds and publishes the `dist/` folder to GitHub Pages (`gh-pages` branch).

---

## 🌐 Deployment

To deploy updates to GitHub Pages:

```bash
npm run deploy
```

---

## 👤 Author

Developed with ❤️ by **Debayan Das**
- GitHub: [@Debayan-3110](https://github.com/Debayan-3110)

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
