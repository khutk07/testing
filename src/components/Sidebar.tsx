import React, { useState } from 'react';
import { LayoutDashboard, FileText, Settings, Menu } from 'lucide-react';
import { ViewType } from '../App';
import '../App.css';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  return (
    <div className={`eva-sidebar ${isExpanded ? 'expanded' : 'collapsed'}`}>
      {/* Top Section Header */}
      <div className={`flex items-center border-b border-[var(--eva-border)] p-3 ${isExpanded ? 'justify-between px-4' : 'justify-center'}`}>
        {isExpanded && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[14px] text-black tracking-tight">UHG</span>
          </div>
        )}
        
        {/* Collapsible Hamburger Controller */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)} 
          className="eva-sidebar-toggle-btn"
          aria-label="Toggle Navigation Container"
        >
          <Menu className="w-5 h-5 text-[var(--eva-text-dark)]" strokeWidth={2} />
        </button>
      </div>

      {/* Navigation List Layout */}
      <div className={`flex flex-col gap-1 mt-4 ${isExpanded ? 'px-2' : 'px-0'}`}>
        
        {/* Menu Row item: Dashboard */}
        <button
          onClick={() => onViewChange('gallery')}
          className={`eva-nav-item ${currentView === 'gallery' ? 'active' : 'inactive'}`}
          title="All Agents Dashboard"
        >
          <LayoutDashboard className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
          {isExpanded && <span>Dashboard Overview</span>}
        </button>

        {/* Menu Row item: JD Agent */}
        <button
          onClick={() => onViewChange('jd_agent')}
          className={`eva-nav-item ${currentView === 'jd_agent' ? 'active' : 'inactive'}`}
          title="JD Creation Agent"
        >
          <FileText className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
          {isExpanded && <span>JD Creation Agent</span>}
        </button>

        {/* Menu Row item: Discovery Assist Agent */}
        <button
          onClick={() => onViewChange('da_hm_agent')}
          className={`eva-nav-item ${currentView === 'da_hm_agent' ? 'active' : 'inactive'}`}
          title="Discovery Assist — HM"
        >
          <Settings className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
          {isExpanded && <span>Discovery Assist</span>}
        </button>
      </div>

      {/* Footer Branding Area */}
      {isExpanded && (
        <div className="mt-auto p-4 border-t border-[var(--eva-border)] bg-[var(--eva-bg-light)]">
          <div className="flex items-center gap-2 font-medium text-[12px] text-[var(--eva-text-dark)]">
            <div className="w-1.5 h-1.5 bg-[var(--eva-welcome-blue)] rounded-full animate-pulse" />
            <span>Optum India Tech</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;