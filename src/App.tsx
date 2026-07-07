import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AgentGallery from './components/AgentGallery';
import JDCreationAgent from './components/JDCreationAgent';
import DiscoveryAssistAgent from './components/DiscoveryAssistAgent';

export type ViewType = 'gallery' | 'jd_agent' | 'da_hm_agent';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('gallery');
  const [agentStatus, setAgentStatus] = useState<string>('Ready');
  const [isAgentBusy, setIsAgentBusy] = useState<boolean>(false);

  const getPageTitle = () => {
    switch (currentView) {
      case 'gallery': return 'Agent Gallery';
      case 'jd_agent': return 'JD Creation Agent';
      case 'da_hm_agent': return 'Discovery Assist Agent — Hiring Manager';
      default: return 'Agent Gallery';
    }
  };

  return (
    // Top-level container changed to flex-col to let the Header occupy 100% width
    <div className="flex flex-col h-screen w-screen overflow-hidden text-[14px]">
      
      {/* 1. Header sits cleanly on top stretching across the view frame */}
      <Header 
        title={getPageTitle()} 
        status={agentStatus} 
        isBusy={isAgentBusy} 
        view={currentView}
      />
      
      {/* 2. Horizontal layout block containing Sidebar and Main Screen content panels */}
      <div className="flex-1 flex overflow-hidden w-full">
        
        {/* Sidebar positioned on the left side under the header line */}
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        
        {/* Active main application content container workspace on the right side */}
        <div className="flex-1 overflow-hidden flex flex-col bg-white">
          {currentView === 'gallery' && (
            <AgentGallery onViewChange={setCurrentView} />
          )}
          {currentView === 'jd_agent' && (
            <JDCreationAgent 
              setStatus={setAgentStatus} 
              setIsBusy={setIsAgentBusy}
              onViewChange={setCurrentView}
            />
          )}
          {currentView === 'da_hm_agent' && (
            <DiscoveryAssistAgent 
              setStatus={setAgentStatus} 
              setIsBusy={setIsAgentBusy} 
              onViewChange={setCurrentView}
            />
          )}
        </div>

      </div>
    </div>
  );
};

export default App;