import React, { useState, useRef } from 'react';
import { jobOpenings } from '../data';
import { 
  Briefcase, MapPin, DollarSign, Clock, HelpCircle, 
  UploadCloud, CheckCircle2, ChevronRight, X, Sparkles, FileText 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { JobOpening } from '../types';

interface CareersProps {
  darkMode: boolean;
}

export default function Careers({ darkMode }: CareersProps) {
  const [activeOpening, setActiveOpening] = useState<JobOpening | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Application Form state
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [showAppliedSuccess, setShowAppliedSuccess] = useState(false);
  const [appliedDetails, setAppliedDetails] = useState<{
    role: string;
    applicationId: string;
    candidate: string;
  } | null>(null);

  // Simulated drag-and-drop upload handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf') || file.name.endsWith('.docx')) {
        setSelectedFile(file);
      } else {
        alert('Please upload a PDF or DOCX file.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOpening || !candidateName || !candidateEmail) return;

    const mockId = `APP-RECRUIT-${Math.floor(100000 + Math.random() * 900000)}`;
    setAppliedDetails({
      role: activeOpening.title,
      applicationId: mockId,
      candidate: candidateName
    });

    // Reset Form
    setCandidateName('');
    setCandidateEmail('');
    setCandidatePhone('');
    setSelectedFile(null);
    setActiveOpening(null);
    setShowAppliedSuccess(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24">
      
      {/* 1. Header Banner */}
      <section className="text-left max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal animate-pulse">
          We are recruiting
        </div>
        <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Join Our Elite Force of<br />
          <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
            Software Architects
          </span>
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Work with exceptional engineers under the direct mentoring of M. Umair. We offer full remote flexibility, private healthcare coverage, high-end hardware provisions, and clear career tracks.
        </p>
      </section>

      {/* 2. Job Listings Boards */}
      <section className="space-y-8">
        <div className="text-left border-b border-slate-800/10 pb-4">
          <h3 className={`text-lg sm:text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Active Career Openings
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {jobOpenings.map((job) => (
            <div
              key={job.id}
              className={`p-6 rounded-3xl border text-left flex flex-col justify-between gap-5 hover:border-brand-royal/40 transition-all ${
                darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${
                    darkMode ? 'bg-slate-800 text-brand-royal' : 'bg-slate-100 text-brand-royal'
                  }`}>
                    {job.department}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Job_Code // {job.id}</span>
                </div>

                <div className="space-y-1">
                  <h4 className={`text-base sm:text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {job.title}
                  </h4>
                  {/* Metadata strip */}
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-brand-royal" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {job.type}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-emerald-400" /> {job.salary}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {job.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/10">
                <button
                  onClick={() => setActiveOpening(job)}
                  className="w-full py-3 bg-brand-royal hover:bg-brand-royal/95 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all shadow-sm"
                >
                  <span>Review Role & Apply</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CORE BENEFITS GRID */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Why Join Us?</span>
          <h2 className={`text-2xl sm:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            High-Performance Engineering Perks
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { title: 'Remote Work', desc: 'Work from anywhere in the world on a fully flexible async calendar.' },
            { title: 'Top Gear', desc: 'Receive high-end MacBook Pro or specialized developer rigs on day one.' },
            { title: 'Health Plans', desc: 'Complete private dental, medical, and counseling covers for your family.' },
            { title: 'Annual Retreats', desc: 'Unwind with the global engineering team at our annual beach retreats.' }
          ].map((perk, i) => (
            <div
              key={i}
              className={`p-5 rounded-2xl border text-left hover:border-brand-royal/30 transition-all ${
                darkMode ? 'bg-slate-900/15 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <h5 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {perk.title}
              </h5>
              <p className="text-xs text-slate-500 leading-relaxed mt-2">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DETAIL APPLICATION DRAWER/MODAL FOR ACTIVE ROLE */}
      <AnimatePresence>
        {activeOpening && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className={`max-w-3xl w-full max-h-[90vh] rounded-3xl p-5 sm:p-8 shadow-2xl border flex flex-col justify-between overflow-hidden ${
                darkMode ? 'bg-brand-dark border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-4 border-slate-800/10 shrink-0">
                <div>
                  <span className="text-[10px] font-bold text-brand-royal uppercase font-mono tracking-wider">
                    RECRUITMENT MATRIX
                  </span>
                  <h4 className={`text-base font-extrabold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    Apply for: {activeOpening.title}
                  </h4>
                </div>
                <button
                  onClick={() => {
                    setActiveOpening(null);
                    setSelectedFile(null);
                  }}
                  className={`p-2 rounded-xl border cursor-pointer ${
                    darkMode ? 'border-slate-800 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <X className="w-4.5 h-4.5 text-slate-500" />
                </button>
              </div>

              {/* Scrollable details and forms */}
              <div className="flex-1 overflow-y-auto pr-1 text-left space-y-6">
                
                {/* Requirements and Responsibilities Matrices */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-500 bg-slate-900/15 p-4 rounded-2xl border border-slate-800/50">
                  <div>
                    <h5 className={`font-bold mb-2.5 uppercase tracking-wide ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Role Requirements
                    </h5>
                    <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                      {activeOpening.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className={`font-bold mb-2.5 uppercase tracking-wide ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Your Responsibilities
                    </h5>
                    <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                      {activeOpening.responsibilities.map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Candidate application form */}
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <h5 className={`text-xs font-bold uppercase tracking-wider border-b pb-1.5 ${
                    darkMode ? 'text-white border-slate-800' : 'text-slate-800 border-slate-100'
                  }`}>
                    Candidate Bio-Data Form
                  </h5>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Zain Malik"
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                        className={`w-full text-xs px-3.5 py-2.5 rounded-xl border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="zain@gmail.com"
                        value={candidateEmail}
                        onChange={(e) => setCandidateEmail(e.target.value)}
                        className={`w-full text-xs px-3.5 py-2.5 rounded-xl border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Phone Number (Optional)</label>
                    <input
                      type="text"
                      placeholder="0300-1234567"
                      value={candidatePhone}
                      onChange={(e) => setCandidatePhone(e.target.value)}
                      className={`w-full text-xs px-3.5 py-2.5 rounded-xl border outline-none ${
                        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  {/* Drag-and-Drop Resume File Upload Area (Fulfills file-upload constraints) */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Resume Upload (PDF / DOCX)</label>
                    
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                        dragOver
                          ? 'border-brand-royal bg-brand-royal/10'
                          : selectedFile
                            ? 'border-emerald-500 bg-emerald-500/5'
                            : darkMode
                              ? 'border-slate-800 bg-slate-900 hover:border-brand-royal/40'
                              : 'border-slate-200 bg-slate-50 hover:border-brand-royal/40'
                      }`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,.docx"
                        className="hidden"
                      />

                      {selectedFile ? (
                        <>
                          <FileText className="w-8 h-8 text-emerald-500" />
                          <div>
                            <p className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                              {selectedFile.name}
                            </p>
                            <p className="text-[10px] text-slate-500">
                              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to dispatch
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-8 h-8 text-slate-400" />
                          <div>
                            <p className={`text-xs font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                              Drag & Drop Resume, or <span className="text-brand-royal font-bold">Browse local files</span>
                            </p>
                            <p className="text-[10px] text-slate-500 mt-0.5">
                              Supports standard PDF or Word DOCX formats up to 5MB size
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-3 border-t border-slate-800/10 flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-brand-royal hover:bg-brand-royal/90 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-md text-center"
                    >
                      Dispatch Application Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveOpening(null);
                        setSelectedFile(null);
                      }}
                      className={`px-5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. APPLIED CONGRATULATIONS SUCCESS POPUP */}
      <AnimatePresence>
        {showAppliedSuccess && appliedDetails && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`max-w-sm w-full rounded-2xl p-5 text-center shadow-2xl border ${
                darkMode ? 'bg-[#0a0f24] border-slate-800' : 'bg-white border-slate-100'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Profile Received!
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-2">
                Congratulations, <span className="font-bold text-slate-800 dark:text-slate-100">{appliedDetails.candidate}</span>! Your CV profile for the <span className="font-bold text-brand-royal">{appliedDetails.role}</span> role has been recorded inside our hiring pipeline.
              </p>

              <div className={`my-4 p-3 rounded-xl border text-left ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className="text-[9px] uppercase font-bold text-slate-500 block">Candidate Tracking Ref</span>
                <span className="font-mono font-bold text-xs text-brand-royal block mt-0.5">{appliedDetails.applicationId}</span>
              </div>

              <p className="text-[10px] text-slate-500">
                M. Umair or our talent coordinator will review your resume portfolio and schedule technical interviews within 3-4 working business days.
              </p>

              <button
                onClick={() => {
                  setShowAppliedSuccess(false);
                  setAppliedDetails(null);
                }}
                className="w-full mt-5 py-2.5 bg-brand-royal text-white rounded-xl text-xs font-bold"
              >
                Return to Boards
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
