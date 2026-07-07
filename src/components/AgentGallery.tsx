import React from 'react';
import { ViewType } from '../App';
import '../index.css'; // Ensuring global variables map cleanly

interface AgentGalleryProps {
  onViewChange: (view: ViewType) => void;
}

const AgentGallery: React.FC<AgentGalleryProps> = ({ onViewChange }) => {
  const customAgents = [
    {
      id: 'jd_agent' as ViewType,
      title: 'JD Creation Agent',
      desc: 'Generate Job Descriptions grounded in pre-approved historical JDs from the JD Repository. Built for Hiring Managers across the organization.',
      tag: 'JD',
      badgeColor: 'var(--eva-welcome-blue)', // #0066F5
    },
    {
      id: 'da_hm_agent' as ViewType,
      title: 'Discovery Assist Agent — Hiring Manager',
      desc: 'Prepare structured discovery checklists before recruiter calls by conversationally gathering inputs from Hiring Managers. Built for Optum Tech, India.',
      tag: 'DA',
      badgeColor: 'var(--eva-navy)', // #002060
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 px-12 pb-16 bg-white">
      {/* Upper Main Banner Row */}
      <div className="flex items-start justify-between mb-9 flex-wrap gap-4 border-b border-[var(--eva-border)] pb-6">
        <div>
          <h1 className="welcomeuser m-0 pb-1">Agent Gallery</h1>
          <p 
            style={{ fontFamily: 'var(--font-eva)', fontSize: '14px', color: 'var(--eva-text-black)' }}
            className="m-0"
          >
            Discover prebuilt agents and manage workflows to optimize cross-functional delivery loops[cite: 1].
          </p>
        </div>
      </div>

      <div 
        className="mb-6 font-semibold uppercase tracking-wider"
        style={{ fontFamily: 'var(--font-eva)', fontSize: '11px', color: 'var(--eva-text-black)', opacity: 0.7 }}
      >
        TA Recruitment Modules • Platform Agents
      </div>

      {/* Grid Container hosting the updated Eva styled components */}
      <div className="flex gap-4 flex-wrap">
        {customAgents.map((agent) => (
          <button
            key={agent.id}
            onClick={() => onViewChange(agent.id)}
            className="bg-white hover:bg-[var(--eva-bg-light)] text-left cursor-pointer transition-all duration-150 flex flex-col justify-between"
            style={{
              boxSizing: 'border-box',
              width: '320px',                  /* Keeps desktop dashboard card aspect ratio */
              minHeight: '160px',
              border: '1px solid var(--eva-tile-blue)', /* Matches screenshot tooltips */
              borderRadius: '8px',            /* Standard border-radius token match */
              padding: '16px',
              gap: '12px'
            }}
          >
            {/* Top Row: Title Descriptor */}
            <div className="flex justify-between items-start gap-2 w-full">
              <span 
                style={{
                  fontFamily: 'var(--font-eva)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--eva-tile-blue)',
                  lineHeight: '1.3'
                }}
              >
                {agent.title}
              </span>
              <span style={{ color: 'var(--eva-tile-blue)', fontSize: '18px', lineHeight: '1' }}>⋮</span>
            </div>

            {/* Description Area */}
            <p 
              className="m-0 flex-1"
              style={{
                fontFamily: 'var(--font-eva)',
                fontSize: '13px',
                color: 'var(--eva-tile-blue)',
                lineHeight: '1.5'
              }}
            >
              {agent.desc}
            </p>

            {/* Bottom Row: Identity Badge Token */}
            <div className="flex items-center gap-2 pt-2 border-t border-[var(--eva-border)] w-full">
              <div 
                className="w-7 h-7 rounded flex items-center justify-center text-white text-[11px] font-bold"
                style={{ backgroundColor: agent.badgeColor }}
              >
                {agent.tag}
              </div>
              <span 
                style={{ fontFamily: 'var(--font-eva)', fontSize: '11px', color: 'var(--eva-tile-blue)' }} 
                className="font-medium"
              >
                Open Agent Workspace
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AgentGallery;