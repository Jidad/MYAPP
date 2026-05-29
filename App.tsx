import React from "react";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="container">
      <header className="header">
        <div className="badge">✅ Deployed via CI/CD</div>
        <h1 className="title">My CI/CD App</h1>
        <p className="subtitle">
          Built with React + TypeScript · Deployed automatically with GitHub
          Actions
        </p>
      </header>

      <main className="main">
        <div className="card">
          <span className="card-icon">⚡</span>
          <h2>Auto Deploy</h2>
          <p>Every push to main triggers a fresh build and deployment.</p>
        </div>

        <div className="card">
          <span className="card-icon">🧪</span>
          <h2>Auto Test</h2>
          <p>Tests run automatically before deployment to catch bugs early.</p>
        </div>

        <div className="card">
          <span className="card-icon">☁️</span>
          <h2>Cloud Hosted</h2>
          <p>Live on Netlify — fast, free, and globally distributed.</p>
        </div>
      </main>

      <footer className="footer">
        <p>
          Pipeline: GitHub → GitHub Actions → Build → Deploy → Live 🚀
        </p>
      </footer>
    </div>
  );
};

export default App;
