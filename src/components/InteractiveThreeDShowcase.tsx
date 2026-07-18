import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, Shield, Cpu, Layout, Server, 
  Layers, Zap, RefreshCw, Activity, ArrowUpRight 
} from 'lucide-react';

interface InteractiveThreeDShowcaseProps {
  darkMode: boolean;
}

export default function InteractiveThreeDShowcase({ darkMode }: InteractiveThreeDShowcaseProps) {
  // State for view mode: 'isometric' | 'exploded' | 'frontal'
  const [viewMode, setViewMode] = useState<'isometric' | 'exploded' | 'frontal'>('isometric');
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  
  // Mouse position state for responsive 3D tilting
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || viewMode !== 'isometric') return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range -0.5 to 0.5
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: 0, y: 0 });
  };

  // Automated gentle levitation effect in isometric view
  const getRotationStyle = () => {
    if (viewMode === 'frontal') {
      return {
        transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)',
        transition: 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
      };
    }
    
    if (viewMode === 'exploded') {
      return {
        transform: 'rotateX(60deg) rotateY(0deg) rotateZ(-35deg) scale(0.9)',
        transition: 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
      };
    }

    // Isometric with interactive mouse tilt
    const rotateX = 55 - (isHovered ? mousePos.y * 20 : 0);
    const rotateZ = -30 + (isHovered ? mousePos.x * 20 : 0);
    
    return {
      transform: `rotateX(${rotateX}deg) rotateY(0deg) rotateZ(${rotateZ}deg)`,
      transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
    };
  };

  // System Layer Definition
  const layers = [
    {
      id: 4,
      name: 'Client Interface Layer',
      icon: Layout,
      color: 'bg-blue-500 border-blue-400 text-blue-500',
      glowColor: 'rgba(37, 99, 235, 0.15)',
      description: 'Ultra-responsive frontend UI crafted in clean React & Tailwind with 120Hz smooth state machines.',
      techs: ['React 18', 'Vite', 'Tailwind', 'Motion'],
      features: ['Dynamic Theme Engine', 'Modular Widgets', 'Zero-latency inputs']
    },
    {
      id: 3,
      name: 'Secure API & Auth Gateway',
      icon: Shield,
      color: 'bg-cyan-500 border-cyan-400 text-cyan-500',
      glowColor: 'rgba(6, 182, 212, 0.15)',
      description: 'Military-grade OAuth protocols and high-throughput proxy routes filtering requests at sub-millisecond rates.',
      techs: ['Express', 'TypeScript', 'HMAC Signatures', 'JWT'],
      features: ['DDoS shielding', 'Token Isolation', 'Auto-scaling cluster']
    },
    {
      id: 2,
      name: 'Cognitive Automation Core',
      icon: Cpu,
      color: 'bg-indigo-500 border-indigo-400 text-indigo-500',
      glowColor: 'rgba(79, 70, 229, 0.15)',
      description: 'Advanced business intelligence models, smart scheduling algorithms, and enterprise integration pipes.',
      techs: ['Gemini Orchestrator', 'Lazy SDK loaders', 'Workers'],
      features: ['Semantic analysis', 'Auto-categorization', 'Anomaly alarms']
    },
    {
      id: 1,
      name: 'Enterprise SQL Database Server',
      icon: Database,
      color: 'bg-emerald-500 border-emerald-400 text-emerald-500',
      glowColor: 'rgba(16, 185, 129, 0.15)',
      description: 'Transactional database pools ensuring ACID compliance with optimized execution query plans.',
      techs: ['MS SQL Server', 'Drizzle ORM', 'Connection Pooling', 'Indexing'],
      features: ['Active-active backup', 'Real-time sync', '99.99% uptime SLA']
    }
  ];

  return (
    <div className="w-full space-y-6 select-none">
      
      {/* 3D View Controller Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-1.5 rounded-full border border-slate-200/60 bg-white/50 backdrop-blur-md shadow-sm max-w-md mx-auto relative z-10">
        <button
          onClick={() => setViewMode('isometric')}
          className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            viewMode === 'isometric'
              ? 'bg-brand-royal text-white shadow-md shadow-brand-royal/15'
              : 'text-slate-600 hover:text-brand-royal hover:bg-slate-100/50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Interactive 3D</span>
        </button>
        <button
          onClick={() => setViewMode('exploded')}
          className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            viewMode === 'exploded'
              ? 'bg-brand-royal text-white shadow-md shadow-brand-royal/15'
              : 'text-slate-600 hover:text-brand-royal hover:bg-slate-100/50'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Explode Layers</span>
        </button>
        <button
          onClick={() => setViewMode('frontal')}
          className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            viewMode === 'frontal'
              ? 'bg-brand-royal text-white shadow-md shadow-brand-royal/15'
              : 'text-slate-600 hover:text-brand-royal hover:bg-slate-100/50'
          }`}
        >
          <Layout className="w-3.5 h-3.5" />
          <span>Flat View</span>
        </button>
      </div>

      {/* 3D Canvas Perspective Frame */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="w-full aspect-[4/3.2] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
        style={{ perspective: '1200px' }}
      >
        
        {/* Light Mode Grid Floor */}
        <div className="absolute inset-0 bg-radial-gradient-glow opacity-30 pointer-events-none" />

        {/* Dynamic Rotation Stage */}
        <div 
          className="relative w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] transition-transform duration-300 ease-out"
          style={{ 
            transformStyle: 'preserve-3d',
            ...getRotationStyle()
          }}
        >
          
          {/* Animated Connective Thread Lines in Exploded mode */}
          {viewMode === 'exploded' && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Vertical connecting pillars in the corners */}
              {[
                'top-8 left-8',
                'top-8 right-8',
                'bottom-8 left-8',
                'bottom-8 right-8'
              ].map((pos, i) => (
                <div
                  key={i}
                  className={`absolute ${pos} w-[2px] h-[320px] bg-gradient-to-b from-brand-royal/30 via-cyan-400/20 to-emerald-500/30`}
                  style={{ 
                    transform: `translateZ(-140px)`,
                    transformStyle: 'preserve-3d'
                  }}
                />
              ))}
            </div>
          )}

          {/* Interactive Floating Layers */}
          {layers.map((layer, idx) => {
            // Calculate static Z offset for exploded mode
            // In isometric, stacking is tighter
            const isExploded = viewMode === 'exploded';
            const isActive = activeLayer === layer.id;
            const isAnyActive = activeLayer !== null;
            
            let zOffset = 0;
            if (isExploded) {
              // Greatly separated
              zOffset = (layer.id - 2.5) * 110;
            } else if (viewMode === 'isometric') {
              // Subtly separated
              zOffset = (layer.id - 2.5) * 32;
              // Elevate on hover
              if (isActive) {
                zOffset += 24;
              }
            } else {
              zOffset = 0;
            }

            return (
              <div
                key={layer.id}
                onMouseEnter={() => setActiveLayer(layer.id)}
                onMouseLeave={() => setActiveLayer(null)}
                className={`absolute inset-0 rounded-3xl transition-all duration-700 p-5 ${
                  viewMode === 'frontal' ? 'relative mt-4 first:mt-0 shadow-lg border' : 'absolute'
                } ${
                  isActive 
                    ? 'scale-[1.03] border-brand-royal' 
                    : isAnyActive 
                      ? 'opacity-45 scale-[0.98]' 
                      : 'opacity-100'
                }`}
                style={viewMode === 'frontal' ? {} : {
                  transform: `translateZ(${zOffset}px)`,
                  transformStyle: 'preserve-3d',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(248, 250, 252, 0.9) 100%)',
                  border: isActive ? '2px solid rgba(37, 99, 235, 0.5)' : '1px solid rgba(37, 99, 235, 0.12)',
                  boxShadow: isActive 
                    ? `0 25px 50px -12px ${layer.glowColor}, 0 0 40px 2px rgba(37, 99, 235, 0.15)`
                    : '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
                }}
              >
                {/* Embedded 3D Glow Plate */}
                <div 
                  className="absolute inset-0 rounded-3xl opacity-20 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${layer.glowColor.replace('0.15', '0.6')} 0%, transparent 70%)`
                  }}
                />

                <div className="h-full w-full flex flex-col justify-between relative z-10 text-left">
                  {/* Layer Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl ${layer.color} bg-white border shadow-sm`}>
                        <layer.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-brand-royal uppercase tracking-widest block font-mono">
                          Tier 0{idx + 1}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
                          {layer.name}
                        </h4>
                      </div>
                    </div>
                    {viewMode !== 'frontal' && (
                      <span className="text-[10px] font-mono font-bold text-slate-300 bg-slate-100 px-2 py-0.5 rounded-md">
                        Z-index: {zOffset}px
                      </span>
                    )}
                  </div>

                  {/* Dynamic Content Inside Layers */}
                  <div className="my-3 flex-1 flex flex-col justify-center">
                    {layer.id === 4 && (
                      /* Live Dashboard Preview Mock */
                      <div className="bg-white border border-slate-100 rounded-xl p-3 shadow-inner space-y-2">
                        <div className="flex items-center justify-between border-b border-slate-50 pb-1.5">
                          <span className="text-[9px] font-mono font-bold text-slate-400">nexus_dashboard_v1</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100/50">
                            <span className="text-[7px] text-slate-400 uppercase font-bold">Inflow</span>
                            <span className="text-xs font-extrabold text-brand-royal block">$45M+</span>
                          </div>
                          <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100/50">
                            <span className="text-[7px] text-slate-400 uppercase font-bold">Speed</span>
                            <span className="text-xs font-extrabold text-cyan-500 block">12ms</span>
                          </div>
                          <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100/50">
                            <span className="text-[7px] text-slate-400 uppercase font-bold">Uptime</span>
                            <span className="text-xs font-extrabold text-emerald-500 block">99.9%</span>
                          </div>
                        </div>
                        <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="bg-brand-royal h-full rounded-full" 
                            animate={{ width: ['20%', '85%', '45%', '85%'] }}
                            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                          />
                        </div>
                      </div>
                    )}

                    {layer.id === 3 && (
                      /* API Auth Gateway Nodes */
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[8px] font-mono text-cyan-600 font-bold">GATEWAY_PROXY_LOAD</span>
                          <span className="text-[8px] text-emerald-500 font-bold font-mono">100% ONLINE</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[9px] bg-white border border-slate-100 px-2 py-1 rounded">
                            <span className="font-mono text-slate-600">GET /api/pos/v1/sync</span>
                            <span className="text-emerald-500 font-bold font-mono">200 OK (8ms)</span>
                          </div>
                          <div className="flex items-center justify-between text-[9px] bg-white border border-slate-100 px-2 py-1 rounded">
                            <span className="font-mono text-slate-600">POST /api/auth/token</span>
                            <span className="text-cyan-500 font-bold font-mono">201 SECURED</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {layer.id === 2 && (
                      /* AI Cognitive Automation Graph */
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center justify-between gap-2">
                        <div className="space-y-1 text-left">
                          <span className="text-[8px] uppercase font-mono text-indigo-500 font-bold">Intelligence Core</span>
                          <p className="text-[9px] text-slate-600 font-semibold leading-tight">Neural pipeline processing automated routing</p>
                        </div>
                        <div className="relative shrink-0 w-12 h-12 flex items-center justify-center">
                          <span className="absolute inset-0 bg-indigo-500/10 rounded-full animate-ping" />
                          <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center relative z-10">
                            <Cpu className="w-4 h-4 text-indigo-600 animate-spin" style={{ animationDuration: '6s' }} />
                          </div>
                        </div>
                      </div>
                    )}

                    {layer.id === 1 && (
                      /* SQL Server Database Relations */
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[8px] font-mono text-emerald-600 font-bold uppercase">
                          <Database className="w-3 h-3 text-emerald-500" /> Relational SQL Schema
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="bg-white border border-slate-100 p-1.5 rounded text-[8px]">
                            <div className="font-bold text-slate-800 pb-0.5 border-b border-slate-50 mb-1">Users</div>
                            <div className="text-slate-400 font-mono">id (PK) INT<br />name VARCHAR</div>
                          </div>
                          <div className="bg-white border border-slate-100 p-1.5 rounded text-[8px]">
                            <div className="font-bold text-slate-800 pb-0.5 border-b border-slate-50 mb-1">POS_Sales</div>
                            <div className="text-slate-400 font-mono">id (PK) BIGINT<br />user_id (FK) INT</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Technologies Tags footer */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {layer.techs.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-[8px] font-bold font-mono px-1.5 py-0.5 rounded-md bg-white text-slate-600 border border-slate-100 shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Selected Layer Info Card */}
      <div className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {activeLayer !== null ? (
            <motion.div
              key={activeLayer}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-md text-left space-y-2 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3 text-brand-royal opacity-10">
                <Layers className="w-16 h-16" />
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  activeLayer === 4 ? 'bg-blue-500' :
                  activeLayer === 3 ? 'bg-cyan-500' :
                  activeLayer === 2 ? 'bg-indigo-500' :
                  'bg-emerald-500'
                }`} />
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Tier 0{5 - activeLayer} Details
                </h5>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 leading-none">
                {layers.find(l => l.id === activeLayer)?.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {layers.find(l => l.id === activeLayer)?.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {layers.find(l => l.id === activeLayer)?.features.map((feat) => (
                  <span 
                    key={feat}
                    className="text-[9px] font-bold text-brand-royal bg-brand-royal/5 border border-brand-royal/10 rounded-full px-2.5 py-1"
                  >
                    ✦ {feat}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-200/80 rounded-2xl p-4 text-center text-xs text-slate-400 font-medium">
              Hover over any architecture layer in the 3D model to inspect real-time component nodes, specifications, and telemetry feeds.
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
