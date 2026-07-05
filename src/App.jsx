import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './lib/AppContext.jsx';
import AppLayout from './components/AppLayout.jsx';

import LandingPage from './pages/LandingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import UploadPage from './pages/UploadPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import GraphPage from './pages/GraphPage.jsx';
import InsightsPage from './pages/InsightsPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import ActionPage from './pages/ActionPage.jsx';

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/graph" element={<GraphPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/action" element={<ActionPage />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}
