import React, { useState, useRef, useEffect } from 'react';
import { ViewType } from '../App';
import conversationData from './conversationData.json'; // Importing the JSON data feed
import '../App.css';

interface JDCreationAgentProps {
  setStatus: (status: string) => void;
  setIsBusy: (busy: boolean) => void;
}

interface Message {
  id: string;
  sender: 'agent' | 'user';
  text?: string;
  type?: 'rationale' | 'draft' | 'final';
}

const JDCreationAgent: React.FC<JDCreationAgentProps> = ({ setStatus, setIsBusy }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  
  // Track our progress index in the JSON array stream
  const [jsonPointer, setJsonIndexPointer] = useState<number>(0);
  const [roleData, setRoleData] = useState({ code: '', title: '', location: '', skills: '', teamDesc: '' });
  const [isTyping, setIsTyping] = useState(false);
  const [currentStepText, setCurrentStepText] = useState('');

  const msgsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    msgsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, currentStepText]);

  // Feed the very first initial agent node from the JSON file on mount
  useEffect(() => {
    if (conversationData && conversationData.length > 0) {
      const initialNode = conversationData[0];
      setMessages([
        { 
          id: initialNode.id, 
          sender: 'agent', 
          text: initialNode.text,
          type: initialNode.attachedType as any
        }
      ]);
      setJsonIndexPointer(1); // Set pointer to wait for the next sequential entry (User entry)
    }
  }, []);

  // Central processor matching JSON payload nodes dynamically
  const processAgentResponsePayload = (payload: typeof conversationData[0]) => {
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      
      if (payload.simulateSteps && payload.simulateSteps.length > 0) {
        setIsBusy(true);
        let index = 0;
        
        const runNextStep = () => {
          if (index >= payload.simulateSteps!.length) {
            setCurrentStepText('');
            setIsBusy(false);
            setStatus('Ready');
            
            setMessages(prev => [
              ...prev,
              { id: payload.id, sender: 'agent', text: payload.text, type: payload.attachedType as any }
            ]);
            return;
          }
          setStatus(payload.simulateSteps![index]);
          setCurrentStepText(payload.simulateSteps![index]);
          index++;
          setTimeout(runNextStep, 900);
        };
        
        runNextStep();
      } else {
        setMessages(prev => [...prev, { id: payload.id, sender: 'agent', text: payload.text, type: payload.attachedType as any }]);
      }
    }, 600);
  };

  const handleSend = () => {
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isTyping) return;

    setInputValue('');
    
    // 1. Append User Input into the View Stream
    const userMsgId = `u_${Date.now()}`;
    setMessages(prev => [...prev, { id: userMsgId, sender: 'user', text: trimmedInput }]);

    // Local data caching for UI representation fields
    if (jsonPointer === 1) {
      const code = trimmedInput.toUpperCase();
      setRoleData(prev => ({ ...prev, code, title: code === 'APC381' ? 'Data Engineering Analyst' : 'Senior Software Engineer' }));
    } else if (jsonPointer === 3) {
      setRoleData(prev => ({ ...prev, location: trimmedInput }));
    } else if (jsonPointer === 5) {
      setRoleData(prev => ({ ...prev, skills: trimmedInput }));
    } else if (jsonPointer === 7) {
      setRoleData(prev => ({ ...prev, teamDesc: trimmedInput.toLowerCase() === 'no' ? '' : trimmedInput }));
    }

    // 2. Fetch the Next Agent Step Node from JSON array data file
    const nextAgentIndex = jsonPointer + 1;
    if (nextAgentIndex < conversationData.length) {
      const nextAgentNode = conversationData[nextAgentIndex];
      
      // Feed JSON entry directly to standard runtime renderer
      setTimeout(() => {
        processAgentResponsePayload(nextAgentNode as any);
        setJsonIndexPointer(nextAgentIndex + 1); // Move index cursor forward over the text nodes
      }, 400);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white w-full">
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 max-w-[1280px] w-full mx-auto">
        <div className="flex gap-12 items-start justify-between w-full">
          
          <div className="flex-1 max-w-full space-y-6">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end w-full' : 'w-full'}`}>
                
                {m.sender === 'user' ? (
                  <div className="user-bubble">
                    {m.text}
                  </div>
                ) : (
                  <div className="flex flex-col gap-1 w-full max-w-[750px]">
                    <div className="flex items-center gap-2 select-none">
                      <div className="w-[18px] h-[18px] rounded bg-[var(--eva-navy)] text-white flex items-center justify-center font-bold text-[9px]">
                        U
                      </div>
                      <span className="font-bold text-[14px]" style={{ color: 'var(--eva-navy)', fontFamily: 'var(--font-eva)' }}>
                        UHG
                      </span>
                    </div>

                    <div className="pl-[26px] w-full">
                      {m.text && (
                        <p className="m-0 text-[16px] leading-relaxed" style={{ color: 'var(--eva-text-dark)', fontFamily: 'var(--font-eva)' }}>
                          {m.text}
                        </p>
                      )}

                      {m.type === 'rationale' && (
                        <div className="border border-[var(--eva-border)] rounded-xl overflow-hidden shadow-sm w-full max-w-[680px] bg-white text-[13.5px] mt-2">
                          <div className="p-4 bg-[var(--eva-bg-light)] border-b border-[var(--eva-border)] flex justify-between items-center">
                            <span className="font-semibold text-[var(--eva-text-black)]">Generation Rationale Trace</span>
                            <span className="font-bold text-[var(--eva-welcome-blue)] text-[15px]">94% Match Fit</span>
                          </div>
                          <div className="p-4 text-[var(--eva-text-dark)] leading-relaxed">
                            Repository scanners matched criteria parameters against 1,247 historical active taxonomy structures.
                          </div>
                        </div>
                      )}

                      {m.type === 'draft' && (
                        <div className="border border-[var(--eva-border)] rounded-xl overflow-hidden shadow-md w-full max-w-[700px] bg-white mt-3">
                          <div className="p-4 bg-[var(--eva-bg-light)] border-b border-[var(--eva-border)]">
                            <h4 className="text-[16px] font-bold text-[var(--eva-text-black)]">{roleData.title || 'Senior Software Engineer'}</h4>
                            <p className="m-0 text-[12px] text-[var(--eva-text-dark)] mt-1">📍 {roleData.location || 'Bengaluru, India'} · Optum Core Solutions</p>
                          </div>
                          <div className="p-5 text-[14px] text-[var(--eva-text-dark)] space-y-4">
                            <div>
                              <span className="text-[12px] font-bold text-[var(--eva-welcome-blue)] uppercase block mb-1">Position Summary</span>
                              <p className="m-0 leading-relaxed">Designing, deploying, and scaling robust computational application frameworks within transactional infrastructure matrices.</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {m.type === 'final' && (
                        <div className="border border-[var(--eva-border)] rounded-xl overflow-hidden shadow-md w-full max-w-[700px] bg-white mt-3">
                          <div className="p-4 bg-[var(--eva-bg-light)] border-b border-[var(--eva-border)]">
                            <h4 className="text-[16px] font-bold text-[var(--eva-text-black)]">{roleData.title || 'Senior Software Engineer'}</h4>
                            <span className="text-[12px] text-emerald-600 font-semibold block mt-0.5">✓ Export Binary Generated</span>
                          </div>
                          <div className="p-4 text-[14px] text-[var(--eva-text-dark)] space-y-2">
                            <div className="p-3 bg-[var(--eva-bg-light)] border border-[var(--eva-border)] rounded-md font-mono text-[12.5px]">
                              MD_HASH_BLOB_EXPORT_VERIFIED_IC4.docx
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {currentStepText && (
              <div className="flex flex-col gap-1 w-full max-w-[750px] animate-pulse">
                <div className="flex items-center gap-2 select-none">
                  <div className="w-[18px] h-[18px] rounded bg-[var(--eva-navy)] text-white flex items-center justify-center font-bold text-[9px]">
                    U
                  </div>
                  <span className="font-bold text-[14px]" style={{ color: 'var(--eva-navy)', fontFamily: 'var(--font-eva)' }}>
                    UHG
                  </span>
                </div>
                <div className="pl-[26px] pt-1 flex items-center gap-2.5">
                  <div className="w-3.5 h-3.5 border-2 border-[var(--eva-welcome-blue)] border-t-transparent rounded-full animate-spin shrink-0" />
                  <span className="text-[13px] text-[var(--eva-text-dark)] font-medium" style={{ fontFamily: 'var(--font-eva)' }}>
                    {currentStepText}
                  </span>
                </div>
              </div>
            )}

            {isTyping && (
              <div className="flex flex-col gap-1 w-full max-w-[750px]">
                <div className="flex items-center gap-2 select-none">
                  <div className="w-[18px] h-[18px] rounded bg-[var(--eva-navy)] text-white flex items-center justify-center font-bold text-[9px]">
                    E
                  </div>
                  <span className="font-bold text-[14px]" style={{ color: 'var(--eva-navy)', fontFamily: 'var(--font-eva)' }}>
                    Eva
                  </span>
                </div>
                <div className="pl-[26px] pt-1">
                  <div className="flex gap-1.5 p-2 px-3 bg-[var(--eva-bg-light)] border border-[var(--eva-border)] rounded-full w-14 justify-center items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>

      <div className="w-full border-t border-[var(--eva-border)] bg-white p-4 shrink-0">
        <div className=" w-full">
          <div className="input-container mx-0 w-full">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="How can I help you..."
              className="w-full h-full border-none bg-transparent resize-none outline-none font-sans text-[14px] text-black"
              rows={2}
            />
            <div className="absolute bottom-3 right-3 text-gray-400 cursor-pointer" onClick={handleSend}>
              <svg className="w-5 h-5 hover:text-[var(--eva-welcome-blue)] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2 21l21-9L2 3v7l15 2-15 2z"/>
              </svg>
            </div>
          </div>
          
          <div className="eva-footer-text mx-0 mt-2">
            Accuracy Disclaimer: This response has been generated by artificial intelligence and may contain errors or missing information. The Company makes no representation, guarantees, or warranties of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information in AI generated responses and expressly disclaims liability for errors and omissions in the contents of AI generated responses.
          </div>
        </div>
      </div>
    </div>
  );
};

export default JDCreationAgent;