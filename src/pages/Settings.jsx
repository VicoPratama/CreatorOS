import React, { useState } from 'react';
import { Settings as SettingsIcon, Key, Link as LinkIcon, Bell, Moon, Save, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Settings.css';

const Settings = () => {
  const { settings, updateSetting } = useAppContext();
  
  const [apiKey, setApiKey] = useState('AQ.Ab8RN6LC0yyjgkFKvqRxt1iBYn...');
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveKey = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const toggleDarkMode = () => {
    updateSetting('darkMode', !settings.darkMode);
  };

  const toggleNotifications = async () => {
    const newValue = !settings.pushNotifications;
    
    if (newValue) {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          updateSetting('pushNotifications', true);
          new Notification("Notifications Enabled!", { body: "You will now receive content deadline reminders." });
        } else {
          alert("Please allow notifications in your browser settings to use this feature.");
          updateSetting('pushNotifications', false);
        }
      } else {
        alert("Your browser does not support push notifications.");
      }
    } else {
      updateSetting('pushNotifications', false);
    }
  };

  return (
    <div className="settings-page">
      <header className="page-header">
        <div>
          <h1 className="serif-title">Settings</h1>
          <p className="text-small" style={{marginTop: '8px'}}>Manage your integrations, API keys, and app preferences.</p>
        </div>
      </header>

      <div className="settings-layout">
        
        {/* Section 1: Integrations */}
        <div className="settings-section">
          <div className="section-header">
            <h2 className="section-title">Connected Accounts</h2>
            <p className="section-desc">Connect your social media accounts to pull analytics into your dashboard.</p>
          </div>
          
          <div className="settings-card card">
            <div className="connection-list">
              
              {/* Instagram Card */}
              <div className="connection-card" style={{ borderColor: 'var(--accent-primary)' }}>
                <div className="connection-info">
                  <div className="connection-icon" style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: 'white' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </div>
                  <div>
                    <div className="connection-name">Instagram</div>
                    <div className="connection-status status-connected">Connected as @vico.creator</div>
                  </div>
                </div>
                <button className="btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Disconnect</button>
              </div>

              {/* YouTube Card */}
              <div className="connection-card">
                <div className="connection-info">
                  <div className="connection-icon" style={{ backgroundColor: '#ff0000', color: 'white' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                    </svg>
                  </div>
                  <div>
                    <div className="connection-name">YouTube</div>
                    <div className="connection-status">Not connected</div>
                  </div>
                </div>
                <button className="btn-primary-small" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Connect</button>
              </div>

              {/* TikTok Card (using generic link icon) */}
              <div className="connection-card">
                <div className="connection-info">
                  <div className="connection-icon" style={{ backgroundColor: '#000000', color: 'white' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                    </svg>
                  </div>
                  <div>
                    <div className="connection-name">TikTok</div>
                    <div className="connection-status">Not connected</div>
                  </div>
                </div>
                <button className="btn-primary-small" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Connect</button>
              </div>

            </div>
          </div>
        </div>

        {/* Section 2: AI Configuration */}
        <div className="settings-section">
          <div className="section-header">
            <h2 className="section-title">AI Configuration</h2>
            <p className="section-desc">Set up your AI provider to enable the Brainstorming Studio.</p>
          </div>
          
          <div className="settings-card card">
            <div className="setting-item">
              <div className="setting-info">
                <div className="setting-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Key size={16} className="text-secondary" /> Gemini API Key
                </div>
                <div className="setting-desc">Required for generating hooks and ideas. Get yours from Google AI Studio.</div>
              </div>
            </div>
            
            <div className="api-key-input-wrapper">
              <input 
                type="password" 
                className="api-key-input" 
                value={apiKey} 
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your API key here..."
              />
              <button 
                className={isSaved ? "btn-outline" : "btn-primary-small"} 
                onClick={handleSaveKey}
                style={{ minWidth: '90px', justifyContent: 'center' }}
              >
                {isSaved ? <><CheckCircle2 size={16} className="text-primary" /> Saved</> : <><Save size={16} /> Save</>}
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: App Preferences */}
        <div className="settings-section">
          <div className="section-header">
            <h2 className="section-title">Preferences</h2>
            <p className="section-desc">Customize your dashboard experience.</p>
          </div>
          
          <div className="settings-card card">
            <div className="setting-item">
              <div className="setting-info">
                <div className="setting-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Bell size={16} className="text-secondary" /> Push Notifications
                </div>
                <div className="setting-desc">Receive alerts for upcoming content deadlines.</div>
              </div>
              <div className="setting-action">
                <label className="toggle-switch">
                  <input type="checkbox" checked={settings.pushNotifications} onChange={toggleNotifications} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
            
            <hr style={{ border: 'none', borderTop: '1px solid var(--bg-primary)' }} />
            
            <div className="setting-item">
              <div className="setting-info">
                <div className="setting-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Moon size={16} className="text-secondary" /> Dark Mode
                </div>
                <div className="setting-desc">Switch between light and dark elegant themes.</div>
              </div>
              <div className="setting-action">
                <label className="toggle-switch">
                  <input type="checkbox" checked={settings.darkMode} onChange={toggleDarkMode} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Settings;
