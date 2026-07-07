import React from 'react';
import { ViewType } from '../App';
import '../App.css';

interface HeaderProps {
  title: string;
  status: string;
  isBusy: boolean;
  view: ViewType;
}

const Header: React.FC<HeaderProps> = () => {
  return (
    <div className="w-full flex flex-col shrink-0 select-none">
      {/* Row 1: Dark Blue Global Accent Ribbon */}
      <div className="eva-header-top-banner" />

      {/* Row 2: Main Branding Row */}
      <div className="eva-header-main-nav flex items-center justify-between px-6">
        
        {/* Left Side Branding Area */}
        <div className="eva-header-logo-container flex items-center gap-2">
          <div 
            className="w-5 h-5 rounded flex items-center justify-center text-white" 
            style={{ backgroundColor: '#0066F5' }}
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
            </svg>
          </div>
          <span style={{  fontWeight: 600, fontSize: '18px' }}className='text-[var(--eva-navy)]'>UHG</span>
        </div>

        {/* Right Side Profile Avatar Icon */}
        <div className="eva-header-profile-avatar">
          NV
        </div>

      </div>
    </div>
  );
};

export default Header;