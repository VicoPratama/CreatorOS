import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Sparkles, Settings, LogOut, KanbanSquare, X } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'mobile-open' : ''}`} onClick={onClose}></div>
      <aside className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="logo-icon text-gradient">
              <Sparkles size={28} />
            </div>
            <h2 className="logo-text">CreatorOS</h2>
          </div>
          <button className="icon-btn close-sidebar-btn" onClick={onClose} style={{ display: 'none' }}>
            <X size={24} />
          </button>
        </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/plan" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <KanbanSquare size={20} />
          <span>Content Plan</span>
        </NavLink>
        <NavLink to="/brainstorm" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Sparkles size={20} />
          <span>AI Studio</span>
        </NavLink>
        
        <div className="nav-section-title" style={{ padding: '1rem 1rem 0.5rem 1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '0.5px' }}>
          Monetization
        </div>
        
        <NavLink to="/ratecard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h14Z"/></svg>
          <span>Ratecard</span>
        </NavLink>
        <NavLink to="/invoice" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
          <span>Invoices</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/settings" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
        <button className="nav-item text-danger">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
