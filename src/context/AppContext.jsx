import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

const defaultTasks = [
  { id: 't1', columnId: 'ideas', title: 'Mechanical Keyboard Review', platform: 'YouTube', date: 'Oct 15', tags: ['Tech', 'Review'] },
  { id: 't2', columnId: 'ideas', title: 'Vite vs NextJS 2026', platform: 'TikTok', date: 'Oct 16', tags: ['Coding', 'Educational'] },
  { id: 't3', columnId: 'scripting', title: 'Desk Setup Tour', platform: 'Instagram', date: 'Oct 18', tags: ['Aesthetic'] },
  { id: 't4', columnId: 'filming', title: 'Day in the life of Developer', platform: 'TikTok', date: 'Oct 12', tags: ['Vlog'] },
  { id: 't5', columnId: 'editing', title: 'Top 5 VSCode Extensions', platform: 'YouTube Shorts', date: 'Oct 10', tags: ['Tips'] },
  { id: 't6', columnId: 'ready', title: 'How I organize my Notion', platform: 'Instagram', date: 'Oct 09', tags: ['Productivity'] },
];

export const AppProvider = ({ children }) => {
  // Load initial states from localStorage or use defaults
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('creatoros_tasks');
    return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
  });

  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem('creatoros_settings');
    return savedSettings ? JSON.parse(savedSettings) : {
      pushNotifications: false,
      darkMode: false
    };
  });

  const [ratecards, setRatecards] = useState(() => {
    const saved = localStorage.getItem('creatorOS_ratecards');
    return saved ? JSON.parse(saved) : [
      { id: 'r1', title: 'Instagram Reel (Under 60s)', price: 1500000, description: 'Include editing & posting' },
      { id: 'r2', title: 'TikTok Video Integration', price: 2500000, description: 'Dedicated mention in first 30s' }
    ];
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('creatorOS_invoices');
    return saved ? JSON.parse(saved) : [];
  });

  // Theme Sync
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [settings.darkMode]);

  // Persist State
  useEffect(() => {
    localStorage.setItem('creatorOS_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('creatorOS_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('creatorOS_ratecards', JSON.stringify(ratecards));
  }, [ratecards]);

  useEffect(() => {
    localStorage.setItem('creatorOS_invoices', JSON.stringify(invoices));
  }, [invoices]);

  const addTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (taskId, updatedData) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updatedData } : t));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const addRatecard = (ratecard) => {
    setRatecards(prev => [...prev, ratecard]);
  };

  const updateRatecard = (id, updatedData) => {
    setRatecards(prev => prev.map(r => r.id === id ? { ...r, ...updatedData } : r));
  };

  const deleteRatecard = (id) => {
    setRatecards(prev => prev.filter(r => r.id !== id));
  };

  const addInvoice = (invoice) => {
    setInvoices(prev => [...prev, invoice]);
  };

  return (
    <AppContext.Provider value={{ 
      tasks, setTasks, addTask, updateTask, deleteTask,
      settings, updateSetting,
      ratecards, addRatecard, updateRatecard, deleteRatecard,
      invoices, addInvoice
    }}>
      {children}
    </AppContext.Provider>
  );
};
