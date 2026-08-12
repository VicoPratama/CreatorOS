import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ContentPlan from './pages/ContentPlan';
import AIStudio from './pages/AIStudio';
import Settings from './pages/Settings';
import Ratecard from './pages/Ratecard';
import Invoice from './pages/Invoice';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="plan" element={<ContentPlan />} />
          <Route path="brainstorm" element={<AIStudio />} />
          <Route path="settings" element={<Settings />} />
          <Route path="ratecard" element={<Ratecard />} />
          <Route path="invoice" element={<Invoice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
