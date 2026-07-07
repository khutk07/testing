import React, { useState, useRef, useEffect } from 'react';
import { ViewType } from '../App';

interface DiscoveryAssistAgentProps {
  setStatus: (status: string) => void;
  setIsBusy: (busy: boolean) => void;
  onViewChange: (view: ViewType) => void;
}

interface FormState {
  title: string;
  aiPersona: string;
  codeSignal: string;
  sellingPoints: string;
  candidatePool: string;
  workArrangement: string;
  shiftTimings: string;
  panelMembers: string;
}

const DiscoveryAssistAgent: React.FC<DiscoveryAssistAgentProps> = ({ setStatus, setIsBusy, onViewChange }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormState>({
    title: 'Senior Software Engineer',
    aiPersona: 'Builder',
    codeSignal: 'Yes',
    sellingPoints: '',
    candidatePool: 'Open to both',
    workArrangement: 'Hybrid',
    shiftTimings: '9 AM – 6 PM IST',
    panelMembers: ''
  });
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [loaderText, setLoaderText] = useState<string>('');

  const handleInputChange = (field: keyof FormState, value: string) => {
    setFormData(prev => ({ ...prev, field: value }));
  };

  const executePipelineAssembling = () => {
    setIsBusy(true);
    setLoaderText('Processing system parameters into Taleo structural nodes...');
    
    setTimeout(() => {
      setLoaderText('Verifying credential clearance and logging tracking metrics...');
      setTimeout(() => {
        setIsBusy(false);
        setLoaderText('');
        setStatus('Ready');
        setIsCompleted(true);
      }, 1200);
    }, 1000);
  };

  const handleNextForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else {
      executePipelineAssembling();
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Top Progress Tracker */}
      <div className="px-6 py-2 border-b border-[#e5e7eb] bg-white shrink-0">
        <div className="max-w-[860px] mx-auto flex items-center gap-3">
          <span className="text-[11px] text-[#9ca3af] font-medium whitespace-nowrap uppercase">Checklist Completion Progress</span>
          <div className="flex-1 h-1 bg-[#e5e7eb] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#1a56db] transition-all duration-500" 
              style={{ width: isCompleted ? '100%' : `${(currentStep / 4) * 90}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-[#1a56db] w-8 text-right">
            {isCompleted ? '100%' : `${Math.round((currentStep / 4) * 90)}%`}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 max-w-[860px] w-full mx-auto">
        {!isCompleted ? (
          <div className="flex gap-4 items-start w-full">
            <div className="w-8 h-8 rounded-lg bg-[#1a56db] text-white flex items-center justify-center font-bold text-[11px] shrink-0">
              ★
            </div>
            
            <div className="flex-1 bg-white border border-[#e5e7eb] rounded-xl overflow-hidden shadow-md">
              <div className="p-4 px-5 bg-[#f9fafb] border-b border-[#e5e7eb] flex justify-between items-center">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#111928]">
                    {currentStep === 1 && "Form 1 of 4 — Role & Posting Details"}
                    {currentStep === 2 && "Form 2 of 4 — Candidate & Performance Parameters"}
                    {currentStep === 3 && "Form 3 of 4 — Logistics & Scheduling Windows"}
                    {currentStep === 4 && "Form 4 of 4 — Interview Panel Configurations"}
                  </h3>
                  <p className="text-[12px] text-[#6b7280] m-0 mt-0.5">Provide ground metrics below to pre-populate transactional validation files.</p>
                </div>
                <span className="bg-[#1a56db] text-white text-[11px] font-semibold py-1 px-2.5 rounded-full">Step {currentStep} / 4</span>
              </div>

              <form onSubmit={handleNextForm} className="p-5 space-y-4">
                {currentStep === 1 && (
                  <>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Requisition Posting Title <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        value={formData.title} 
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full border border-[#e5e7eb] rounded-lg p-2 px-3 text-[13.5px] focus:border-[#93c5fd] outline-none" 
                        required 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">AI Operational Persona <span className="text-red-500">*</span></label>
                      <div className="flex gap-3">
                        {['User', 'Builder', 'Scientist'].map(opt => (
                          <label key={opt} className={`flex-1 border rounded-lg p-2.5 px-4 flex items-center gap-2 cursor-pointer text-[13px] ${formData.aiPersona === opt ? 'border-[#1a56db] bg-[#eff6ff] text-[#1a56db] font-medium' : 'border-[#e5e7eb] bg-white text-[#6b7280]'}`}>
                            <input 
                              type="radio" 
                              name="aiPersona" 
                              checked={formData.aiPersona === opt} 
                              onChange={() => handleInputChange('aiPersona', opt)}
                              className="accent-[#1a56db]" 
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {currentStep === 2 && (
                  <>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Is a Core Assessment Applicable? <span className="text-red-500">*</span></label>
                      <div className="flex gap-3">
                        {['Yes', 'No'].map(opt => (
                          <label key={opt} className={`flex-1 border rounded-lg p-2.5 px-4 flex items-center gap-2 cursor-pointer text-[13px] ${formData.codeSignal === opt ? 'border-[#1a56db] bg-[#eff6ff] text-[#1a56db] font-medium' : 'border-[#e5e7eb] bg-white text-[#6b7280]'}`}>
                            <input 
                              type="radio" 
                              name="codeSignal" 
                              checked={formData.codeSignal === opt} 
                              onChange={() => handleInputChange('codeSignal', opt)}
                              className="accent-[#1a56db]" 
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Key Differentiating Role Selling Points <span className="text-red-500">*</span></label>
                      <textarea 
                        value={formData.sellingPoints} 
                        onChange={(e) => handleInputChange('sellingPoints', e.target.value)}
                        placeholder="State why candidates would find this deployment position structurally attractive..." 
                        rows={3} 
                        className="w-full border border-[#e5e7eb] rounded-lg p-2 px-3 text-[13.5px] focus:border-[#93c5fd] outline-none" 
                        required 
                      />
                    </div>
                  </>
                )}

                {currentStep === 3 && (
                  <>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Target Pipeline Candidate Pool <span className="text-red-500">*</span></label>
                      <div className="flex gap-3">
                        {['Internal Only', 'Open to both'].map(opt => (
                          <label key={opt} className={`flex-1 border rounded-lg p-2.5 px-4 flex items-center gap-2 cursor-pointer text-[13px] ${formData.candidatePool === opt ? 'border-[#1a56db] bg-[#eff6ff] text-[#1a56db] font-medium' : 'border-[#e5e7eb] bg-white text-[#6b7280]'}`}>
                            <input 
                              type="radio" 
                              name="candidatePool" 
                              checked={formData.candidatePool === opt} 
                              onChange={() => handleInputChange('candidatePool', opt)}
                              className="accent-[#1a56db]" 
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Work Arrangement Profile <span className="text-red-500">*</span></label>
                      <div className="flex gap-3">
                        {['WFO', 'Hybrid', 'Remote'].map(opt => (
                          <label key={opt} className={`flex-1 border rounded-lg p-2.5 px-4 flex items-center gap-2 cursor-pointer text-[13px] ${formData.workArrangement === opt ? 'border-[#1a56db] bg-[#eff6ff] text-[#1a56db] font-medium' : 'border-[#e5e7eb] bg-white text-[#6b7280]'}`}>
                            <input 
                              type="radio" 
                              name="workArrangement" 
                              checked={formData.workArrangement === opt} 
                              onChange={() => handleInputChange('workArrangement', opt)}
                              className="accent-[#1a56db]" 
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {currentStep === 4 && (
                  <>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Assigned Shift Timing Matrix <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        value={formData.shiftTimings} 
                        onChange={(e) => handleInputChange('shiftTimings', e.target.value)}
                        className="w-full border border-[#e5e7eb] rounded-lg p-2 px-3 text-[13.5px] focus:border-[#93c5fd] outline-none" 
                        required 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[13px] font-semibold text-[#111928]">Interview Panel Evaluators (Names / Roles) <span className="text-red-500">*</span></label>
                      <textarea 
                        value={formData.panelMembers} 
                        onChange={(e) => handleInputChange('panelMembers', e.target.value)}
                        placeholder="List engineering resource anchors assigned to track structural screening sessions..." 
                        rows={3} 
                        className="w-full border border-[#e5e7eb] rounded-lg p-2 px-3 text-[13.5px] focus:border-[#93c5fd] outline-none" 
                        required 
                      />
                    </div>
                  </>
                )}

                <div className="pt-3 border-t border-[#e5e7eb] flex justify-between items-center bg-[#f9fafb] -mx-5 -mb-5 p-4 px-5">
                  <span className="text-[11.5px] text-[#9ca3af]">Fields marked <span className="text-red-500">*</span> map to mandatory targets.</span>
                  <button type="submit" className="bg-[#1a56db] hover:bg-[#1447b8] text-white font-medium text-[13.5px] py-1.5 px-[18px] rounded-lg flex items-center gap-1.5 cursor-pointer border-none shadow-sm">
                    {currentStep === 4 ? 'Complete and Compile' : 'Save & Continue'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          /* Final Checklist Layout */
          <div className="w-full max-w-[740px] border border-[#e5e7eb] rounded-xl overflow-hidden shadow-md bg-white animate-fade-in mx-auto">
            <div className="p-4 px-5 bg-[#f9fafb] border-b border-[#e5e7eb]">
              <h3 className="text-[15px] font-semibold text-[#111928]">Discovery Evaluation Checklist — Summary</h3>
              <p className="text-[12px] text-[#6b7280] m-0 mt-0.5">REQ-2026-4821 · Active Workspace Asset Validation Profile • Ready for Delivery Pipelines</p>
            </div>
            
            <div className="divide-y divide-[#f3f4f6]">
              {/* Section block row map helper */}
              {[
                ['Role & Specifications', [
                  ['Target Title Descriptor', formData.title],
                  ['AI Operating Category', formData.aiPersona],
                  ['Core CodeSignal Metric', formData.codeSignal]
                ]],
                ['Deployment Logistics', [
                  ['Work Model Assignment', formData.workArrangement],
                  ['Execution Window Shift', formData.shiftTimings],
                  ['Pipeline Target Sourcing', formData.candidatePool]
                ]],
                ['Panel Configuration', [
                  ['Assigned Evaluation Assets', formData.panelMembers || 'Not Provided'],
                  ['Position Focal Points', formData.sellingPoints || 'Not Provided']
                ]]
              ].map(([secTitle, fields]) => (
                <div key={secTitle as string} className="p-4 px-5 bg-white">
                  <span className="text-[11px] font-bold text-[#1a56db] uppercase tracking-wider block mb-2">{secTitle as string}</span>
                  <div className="grid grid-cols-[170px_1fr] gap-x-4 gap-y-1 text-[13px]">
                    {(fields as string[][]).map(([lbl, val]) => (
                      <React.Fragment key={lbl}>
                        <span className="text-[#9ca3af] font-medium py-0.5">{lbl}</span>
                        <span className="text-[#111928] py-0.5">{val}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-[14px] px-5 bg-[#f9fafb] border-t border-[#e5e7eb] flex justify-between items-center flex-wrap gap-3">
              <div className="flex gap-3 text-[11.5px] text-[#9ca3af]">
                <span>REQ-2026_Checklist_Draft.docx</span>
                <span>•</span>
                <span>Active Discovery Drive Block</span>
              </div>
              <div className="flex gap-2">
                <button className="py-1.5 px-3.5 rounded-md border border-[#e5e7eb] bg-white text-[#6b7280] text-[13px] font-medium hover:bg-[#f3f4f6]">Copy Payload</button>
                <button className="py-1.5 px-4 bg-[#1a56db] text-white text-[13px] font-medium rounded-md hover:bg-[#1447b8]">Download Complete Asset File</button>
              </div>
            </div>
          </div>
        )}

        {loaderText && (
          <div className="flex gap-3 items-center p-3 px-4.5 bg-white border border-[#e5e7eb] rounded-lg max-w-[500px] mx-auto w-full shadow-sm">
            <div className="w-4 h-4 border-2 border-[#1a56db] border-t-transparent rounded-full animate-loader shrink-0" />
            <div className="text-[13.5px] text-[#111928] font-medium">{loaderText}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscoveryAssistAgent;