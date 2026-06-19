import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  FiCompass, FiPenTool, FiCode, FiShield, FiSend, FiMessageSquare,
  FiCpu
} from 'react-icons/fi';

const workflowSteps = [
  {
    title: 'Plan',
    subtitle: 'Strategy & Scope',
    desc: 'Research and define the roadmap.',
    icon: FiCompass,
    angle: 0, // Top
  },
  {
    title: 'Design',
    subtitle: 'UI/UX & Architecture',
    desc: 'Craft intuitive interfaces & systems.',
    icon: FiPenTool,
    angle: 60, // Top Right
  },
  {
    title: 'Develop',
    subtitle: 'Coding & Implementation',
    desc: 'Build scalable and secure code.',
    icon: FiCode,
    angle: 120, // Bottom Right
  },
  {
    title: 'Test',
    subtitle: 'QA & Validation',
    desc: 'Exhaustive testing & security checks.',
    icon: FiShield,
    angle: 180, // Bottom
  },
  {
    title: 'Release',
    subtitle: 'Deploy & Launch',
    desc: 'Seamless deployment to production.',
    icon: FiSend,
    angle: 240, // Bottom Left
  },
  {
    title: 'Feedback',
    subtitle: 'Review & Improve',
    desc: 'Gather data and iterate rapidly.',
    icon: FiMessageSquare,
    angle: 300, // Top Left
  }
];


const Workflow = () => {
  const containerRef = useRef(null);

  // Mouse Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative py-10 md:py-12 bg-[#ffffff] overflow-hidden font-['Inter',sans-serif] border-t border-slate-100"
    >
      {/* 80x80 Engineering Grid */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #0f172a 1px, transparent 1px),
            linear-gradient(to bottom, #0f172a 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating Particles & Energy Dots (Removed for performance) */}

      {/* Ambient Radial Glows with Parallax */}
      <motion.div 
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-[#2563EB] rounded-full blur-[80px] opacity-[0.15] pointer-events-none z-0" 
      />
      <motion.div 
        style={{ x: useTransform(springX, v => -v), y: useTransform(springY, v => -v) }}
        className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-[#00C6FF] rounded-full blur-[80px] opacity-[0.16] pointer-events-none z-0" 
      />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#DCE6F5] bg-white/80 backdrop-blur-sm shadow-sm mb-8"
          >
            <span className="text-xl">⚡</span>
            <span className="text-[#0f172a] text-[12px] font-bold tracking-[3px] uppercase">
              DEVELOPMENT WORKFLOW
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[40px] md:text-[56px] lg:text-[64px] font-[900] leading-[1.05] tracking-tight text-[#0f172a] mb-6"
          >
            From Idea to<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#00C6FF]">Digital Excellence</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[18px] md:text-[20px] font-medium text-[#64748B] max-w-[800px] leading-relaxed"
          >
            Our proven six-step process ensures every project is delivered with precision, quality, and measurable business impact.
          </motion.p>
        </div>

        {/* Circular Digital Command Center (Desktop) */}
        <div className="hidden lg:flex relative w-full h-[650px] items-center justify-center mb-6">
          
          {/* Animated SVG Connection Ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <svg className="w-[600px] h-[600px]" style={{ transform: "rotate(-90deg)" }}>
              {/* Background Ring */}
              <circle cx="300" cy="300" r="260" fill="none" stroke="rgba(37,99,235,0.2)" strokeWidth="2" strokeDasharray="8 8" />
              
              {/* Animated Beam */}
              <motion.circle 
                cx="300" 
                cy="300" 
                r="260" 
                fill="none" 
                stroke="url(#gradientStroke)" 
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="200 2200"
                whileInView={{ strokeDashoffset: [2400, 0] }}
                viewport={{ once: false }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              
              <defs>
                <linearGradient id="gradientStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#00C6FF" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Central AI Core */}
          <div className="relative z-20 w-[200px] h-[200px] rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] border-4 border-white shadow-[0_20px_60px_rgba(37,99,235,0.3)] flex flex-col items-center justify-center p-6 group overflow-hidden">
            
            {/* Central Pulse */}
            <motion.div 
              className="absolute inset-0 rounded-full bg-white/20"
              whileInView={{ opacity: [0, 0.4, 0], scale: [0.8, 1.15, 0.8] }}
              viewport={{ once: false }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Inner Ring */}
            <div className="absolute inset-2 rounded-full border border-white/20" />
            <div className="absolute inset-5 rounded-full border border-white/10" />

            <div className="relative z-10 flex flex-col items-center text-center group-hover:scale-105 transition-transform duration-700">
              <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-3 border border-white/20 shadow-lg">
                <FiCpu className="w-7 h-7 text-white animate-pulse" />
              </div>
              <h3 className="text-[16px] font-black text-white leading-[1.1] tracking-tight">Quantromind<br/>Workflow</h3>
            </div>
          </div>

          {/* Orbiting Nodes */}
          {workflowSteps.map((step, idx) => {
            const radius = 260;
            const angleRad = (step.angle - 90) * (Math.PI / 180);
            const x = Math.cos(angleRad) * radius;
            const y = Math.sin(angleRad) * radius;

            return (
              <div
                key={idx}
                className="absolute z-30 group cursor-default"
                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%, -50%)' }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15, type: "spring", stiffness: 100 }}
                >
                  <div className="w-[120px] h-[120px] bg-white border border-slate-100 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center text-center p-3 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(37,99,235,0.15)] hover:border-blue-200 relative overflow-hidden group-hover:bg-white z-40">
                    
                    {/* Hover Background Wash */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2563EB] border border-slate-100 mb-2 group-hover:bg-[#2563EB] group-hover:text-white transition-all duration-500 group-hover:shadow-[0_6px_12px_rgba(37,99,235,0.3)] group-hover:-translate-y-1 relative z-10">
                      <step.icon className="w-4 h-4" />
                    </div>
                    
                    <div className="relative z-10">
                      <h4 className="text-[13px] font-black text-[#0f172a] mb-1 group-hover:text-[#2563EB] transition-colors leading-tight">{step.title}</h4>
                      <p className="text-[8px] font-bold tracking-widest text-[#00C6FF] uppercase leading-tight line-clamp-1">{step.subtitle}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Mobile Grid Layout (Hidden on Desktop) */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 relative">
          {workflowSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="w-full bg-white/95 backdrop-blur-md border border-slate-100 rounded-[28px] shadow-[0_8px_20px_rgba(0,0,0,0.04)] flex flex-col items-center text-center p-6 group hover:border-blue-200 hover:shadow-[0_15px_40px_rgba(37,99,235,0.08)] hover:-translate-y-1 transition-all overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#2563EB] border border-slate-100 mb-3 group-hover:bg-[#2563EB] group-hover:text-white transition-all duration-500 group-hover:-translate-y-1 relative z-10">
                <step.icon className="w-5 h-5" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[16px] font-black text-[#0f172a] mb-1 group-hover:text-[#2563EB] transition-colors">{step.title}</h4>
                <p className="text-[10px] font-bold tracking-widest text-[#00C6FF] uppercase">{step.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>



      </div>
    </section>
  );
};

export default Workflow;
