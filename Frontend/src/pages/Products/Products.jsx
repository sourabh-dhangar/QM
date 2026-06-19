import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
  ArrowRight, CheckCircle2, Rocket, ArrowUpRight, Play, Activity, Users,
  Database, Globe, Building2, Cpu, Cloud, Lock, Plane, ShoppingCart, Home,
  Factory, GraduationCap, Wallet, HeartPulse, Truck
} from 'lucide-react';
import SEO from '../../components/ui/SEO';

const ease = [0.16, 1, 0.3, 1];
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };

const Counter = ({ end }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(end.replace(/\D/g, '')) || 0;
  const suffix = end.replace(/[0-9]/g, '');
  const prefix = end.startsWith('+') ? '+' : '';
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || num === 0) {
      if (inView && num === 0) setVal(end); // for non-numeric like "AI Powered"
      return;
    }
    let f = 0;
    const id = setInterval(() => { f++; setVal(Math.round((f / 45) * num)); if (f >= 45) clearInterval(id); }, 25);
    return () => clearInterval(id);
  }, [inView, num, end]);

  if (num === 0) return <span ref={ref}>{end}</span>;
  return <span ref={ref}>{prefix}{val}{suffix}</span>;
};

const ScrollReveal = ({ children, className = "", variants = stagger }) => (
  <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className={className}>
    {children}
  </motion.div>
);

const Products = () => {
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(heroProgress, [0, 1], [0, 200]);

  // Spotlight effect state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  // 1. HERO DATA
  const HERO_STATS = [
    { val: '8+', label: 'Products' },
    { val: '50+', label: 'Projects Delivered' },
    { val: '99%', label: 'Client Satisfaction' },
    { val: '24/7', label: 'Support' }
  ];

  // 2. WHY OUR PRODUCTS
  const WHY_PRODUCTS = [
    { title: 'Enterprise Ready', icon: Building2, desc: 'Built for millions of users with high availability.' },
    { title: 'AI Powered', icon: Cpu, desc: 'Intelligent automation embedded in the core.' },
    { title: 'Cloud Native', icon: Cloud, desc: 'Seamlessly auto-scaling infrastructure.' },
    { title: 'Highly Secure', icon: Lock, desc: 'Bank-grade encryption and access controls.' }
  ];

  // 3 & 4. SAAS PRODUCTS
  const SAAS_PRODUCTS = [
    {
      title: 'HRMS',
      desc: 'A comprehensive Human Resource Management System built to handle enterprise-scale employee data, payroll processing, and performance tracking seamlessly.',
      img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80',
      stack: ['React', 'Node.js', 'MongoDB', 'Express'],
      features: ['Automated Payroll Processing', 'Employee Self-Service Portal', 'Leave & Attendance Tracking', 'Performance Appraisals']
    },
    {
      title: 'Billing System',
      desc: 'An intelligent invoicing and billing dashboard designed for rapid transaction processing, recurring subscriptions, and detailed financial analytics.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
      stack: ['React', 'Python', 'PostgreSQL', 'AWS'],
      features: ['Automated Invoicing', 'Multi-currency Support', 'Real-time Tax Calculation', 'Detailed Financial Reports']
    },
    {
      title: 'Raktdaan',
      desc: 'A critical hospital management and blood donation platform ensuring real-time inventory tracking and rapid emergency response coordination.',
      img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80',
      stack: ['React Native', 'Node.js', 'Firebase', 'Google Maps'],
      features: ['Real-time Blood Inventory', 'Donor Matching Algorithm', 'Hospital Network Sync', 'Emergency SOS Alerts']
    }
  ];

  // 5. CUSTOM CLIENT SOLUTIONS
  const CLIENT_SOLUTIONS = [
    {
      name: 'photo event',
      category: 'photoenvent',
      desc: 'An AI-powered event photography platform that automates face-recognition, high-res photo sorting, and instant sharing for guests and photographers.',
      img: '/photo_event_mockup.webp',
      features: ['AI Face Recognition', 'Instant Sharing', 'Secure Gallery', 'Watermark Protection'],
      hasLive: true,
      liveUrl: 'https://photoevent.quantromind.com'
    },
    {
      name: 'Bus Ticket Booking System',
      category: '',
      desc: 'Production project consuming third-party live APIs for real-time bus booking and live activity tracking.',
      img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80',
      features: ['Real-time API', 'Live Booking', 'Payment Integration', 'Activity Tracking'],
      hasLive: true
    },
    {
      name: 'Electronic Seva (E-Seva)',
      category: '',
      desc: 'Built a portal for managing government-related document services with role-based login, authentication, and an admin dashboard.',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80',
      features: ['Role-based Login', 'Admin Dashboard', 'Document Management', 'Status Tracking'],
      hasLive: true
    }
  ];

  // 6. NEW - INDUSTRIES WE SERVE
  const INDUSTRIES = {
    healthcare: { title: 'Healthcare', icon: HeartPulse, desc: 'Medical software, telemedicine, hospital management & AI diagnostics.', img: '/healthcare_industry.webp', tags: [] },
    entertainment: { title: 'Entertainment', icon: GraduationCap, desc: 'Streaming platforms, ticketing systems, media management & AR/VR experiences.', img: '/entertainment_industry.webp', tags: [] },
    real_estate: { title: 'Real Estate', icon: Home, desc: 'Property management software development, virtual reality property tours, real estate market analysis software development, real estate listing platform development and more.', img: '/real_estate_industry.webp', tags: [] },
    ecommerce: { title: 'E-commerce', icon: ShoppingCart, desc: 'Online store development, inventory management, CRM, and secure payment gateways.', img: '/ecommerce_industry.webp', tags: [] },
    finance: { title: 'Banking & Finance', icon: Wallet, desc: 'FinTech solutions, secure banking portals, automated payments & fraud detection.', img: '/banking_finance_industry.webp', tags: [] },
    travel: { title: 'Travel & Hospitality', icon: Plane, desc: 'Booking platforms, hotel management systems, and dynamic pricing engines.', img: '/travel_hospitality_industry.webp', tags: [] },
    manufacturing: { title: 'Manufacturing', icon: Factory, desc: 'ERP systems, IoT integration, automated factory floor monitoring & supply chain.', img: '/manufacturing_industry.webp', tags: [] },
    logistics: { title: 'Logistics', icon: Truck, desc: 'Warehouse automation, fleet tracking, route optimization & real-time analytics.', img: '/logistics_industry.webp', tags: [] },
  };

  const STATS_BAR = [
    { val: '50+', label: 'Projects Delivered' },
    { val: '100%', label: 'Client Satisfaction' },
    { val: '8+', label: 'Industries Served' },
    { val: 'AI Powered', label: 'Enterprise Solutions' }
  ];

  return (
    <div
      className="bg-white min-h-screen overflow-x-hidden font-sans text-slate-900 selection:bg-blue-600/30 selection:text-blue-900 relative"
      onMouseMove={handleMouseMove}
    >
      <SEO
        title="Products & Solutions | Quantromind Technologies"
        description="Software that moves business forward. Explore our enterprise-grade SaaS products including HRMS, Billing Systems, Raktdaan, and custom client solutions."
        keywords="Quantromind Products, HRMS, Billing System, SaaS, Enterprise Software, Custom Solutions, Industries"
        url="/products"
      />

      {/* GLOBAL BACKGROUND EFFECTS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px] opacity-40"></div>
        <motion.div
          className="absolute w-[800px] h-[800px] bg-blue-400/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
          animate={{ x: mousePosition.x, y: mousePosition.y }}
        />
        <motion.div
          whileInView={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          viewport={{ once: false }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-0 w-[800px] h-[800px] bg-blue-100 rounded-full blur-[80px] -translate-x-1/2"
        />
        <motion.div
          whileInView={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          viewport={{ once: false }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-cyan-100 rounded-full blur-[80px] translate-x-1/3"
        />
      </div>

      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative flex items-center justify-center pt-32 lg:pt-40 pb-20 z-10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16">
          <motion.div className="lg:w-1/2 relative z-10 text-center lg:text-left mt-10 lg:mt-0">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-[0.2em] mb-8 shadow-sm">
                <Rocket size={14} className="animate-bounce" />
                Products & Solutions
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-6xl md:text-7xl lg:text-[80px] font-black text-slate-900 leading-[1.05] tracking-tight mb-8">
                Software that <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">Moves Business <br className="hidden md:block" />Forward.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-xl md:text-2xl text-slate-500 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-12">
                From AI-powered platforms to enterprise-grade management systems, we create scalable digital products designed for modern businesses.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5 mb-16 w-full sm:w-auto">
                <button className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 shadow-[0_10px_20px_rgba(37,99,235,0.2)]">
                  <span className="relative z-10 flex items-center justify-center gap-2">Explore Products <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
                </button>
                <button className="w-full sm:w-auto group px-8 py-4 bg-white/50 backdrop-blur-sm text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:border-blue-300 hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  Schedule Demo <Play size={18} className="text-blue-600 group-hover:scale-110 transition-transform" />
                </button>
              </motion.div>


            </motion.div>
          </motion.div>

          <motion.div className="lg:w-1/2 relative hidden md:block perspective-1000">
            <motion.div
              whileInView={{ y: [-15, 15, -15], rotateX: [2, -2, 2], rotateY: [-2, 2, -2] }}
              viewport={{ once: false }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-[32px] overflow-hidden shadow-[0_30px_60px_rgba(37,99,235,0.15)] border border-slate-100 preserve-3d"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-cyan-400/10 z-10 mix-blend-overlay pointer-events-none"></div>
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" alt="SaaS Dashboard" loading="lazy" decoding="async" width={680} height={510} className="w-full h-auto object-cover opacity-95" />

              <motion.div whileInView={{ y: [0, -10, 0] }} viewport={{ once: false }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute top-10 -left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-white flex items-center gap-4 z-20">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><Activity size={20} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Revenue Growth</p>
                  <p className="text-lg font-black text-slate-900">+42.8%</p>
                </div>
              </motion.div>

              <motion.div whileInView={{ y: [0, 10, 0] }} viewport={{ once: false }} transition={{ duration: 6, repeat: Infinity, delay: 2 }} className="absolute bottom-10 -right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-white flex items-center gap-4 z-20">
                <div className="w-10 h-10 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center"><Users size={20} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Active Users</p>
                  <p className="text-lg font-black text-slate-900">12,450</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHY OUR PRODUCTS */}
      <section className="py-24 relative z-10 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_PRODUCTS.map((feature, i) => (
              <div key={i} className="group relative p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)] transition-all duration-500 overflow-hidden hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-[0_0_20px_rgba(37,99,235,0.1)] group-hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-500 font-light">{feature.desc}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 3 & 4. SAAS & SERVICE PRODUCTS */}
      <section className="py-32 relative z-10 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-[1400px] mx-auto px-6">
          <ScrollReveal className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 md:mb-24 gap-6 md:gap-0">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-[0.2em] mb-6">
                <Rocket size={14} /> Service-Based Products
              </div>
              <h2 className="text-6xl md:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight">
                SaaS & Service <br /> Products
              </h2>
            </div>
            <div className="max-w-md mt-6 md:mt-0">
              <p className="text-xl text-slate-500 font-light leading-relaxed">
                Ready-to-use platforms and enterprise software built to scale your business operations seamlessly.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SAAS_PRODUCTS.map((product, i) => (
              <ScrollReveal key={i} className="group flex flex-col bg-white rounded-[32px] border border-slate-200 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(37,99,235,0.12)] transition-all duration-500 hover:-translate-y-2 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>

                <div className="relative aspect-[16/9] overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <img src={product.img} alt={product.title} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-800 shadow-sm flex items-center gap-2 border border-slate-100">
                    <Database size={12} className="text-blue-600" /> Platform
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow relative z-20 bg-white">
                  <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{product.title}</h3>
                  <p className="text-slate-500 font-light text-sm leading-relaxed mb-6 flex-grow">{product.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.stack.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-bold tracking-wider uppercase rounded-md cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3 mb-8">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 group/feat">
                        <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" />
                        <span className="text-slate-600 text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="mt-auto w-full py-4 bg-slate-50 group-hover:bg-blue-600 text-slate-700 group-hover:text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 border border-slate-200 group-hover:border-blue-600 shadow-sm">
                    Request Demo <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CUSTOM CLIENT SOLUTIONS */}
      <section className="py-32 relative z-10 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <ScrollReveal className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <Globe size={14} /> Client Implementations
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] tracking-tight mb-6">
              Custom Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">Solutions</span>
            </h2>
            <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
              Real-world applications built for performance, security, and massive scale.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-10">
            {CLIENT_SOLUTIONS.map((project, i) => (
              <ScrollReveal key={i} className="group bg-white rounded-[40px] border border-slate-100 shadow-[0_15px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(37,99,235,0.1)] transition-all duration-500 overflow-hidden hover:-translate-y-2 flex flex-col md:flex-row items-center relative">

                {/* Left Side: Floating Image */}
                <div className="w-full md:w-5/12 p-6 md:p-8">
                  <div className="w-full aspect-[4/3] relative rounded-[24px] overflow-hidden shadow-lg border border-slate-100/50">
                    <div className="absolute inset-0 bg-slate-900/10 z-10 group-hover:bg-transparent transition-colors pointer-events-none"></div>
                    <img src={project.img} alt={project.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>

                {/* Right Side: Content */}
                <div className="w-full md:w-7/12 p-8 md:py-12 md:pr-12 md:pl-4 flex flex-col">

                  {/* Top Bar: Icon and WEB tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                      <Globe size={24} />
                    </div>
                    <span className="px-4 py-1.5 bg-slate-50 border border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-full">
                      WEB
                    </span>
                  </div>

                  {/* Title and Category/Description */}
                  <div className="mb-6 flex-grow flex flex-col justify-start">
                    <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{project.name}</h3>
                    {project.category && (
                      <p className="text-slate-400 font-medium text-sm lowercase tracking-wide mb-4">{project.category}</p>
                    )}
                    {project.desc && (
                      <p className="text-slate-500 font-light text-[15px] leading-relaxed mb-6">{project.desc}</p>
                    )}

                    {/* Features Grid */}
                    {project.features && project.features.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mt-4">
                        {project.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                            <span className="text-slate-600 text-sm font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Right Aligned Buttons */}
                  <div className="mt-6 md:mt-auto flex flex-col sm:flex-row sm:justify-end gap-3 sm:gap-4 w-full">
                    {project.hasLive && (
                      <a href={project.liveUrl || "#"} target="_blank" rel="noreferrer" className="w-full sm:w-auto px-6 py-2.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                        Live <ArrowUpRight size={16} />
                      </a>
                    )}
                    <button className="w-full sm:w-auto px-8 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 group/btn shadow-md">
                      Demo <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEW - INDUSTRIES WE SERVE */}
      <section className="py-32 relative z-10 bg-slate-50/50 border-t border-slate-100 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <ScrollReveal className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-[0.2em] mb-6 shadow-sm">
              🌍 GLOBAL IMPACT
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight mb-6">
              Industries <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">We Serve.</span>
            </h2>
            <p className="text-xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed">
              From startups to enterprise organizations, we develop scalable software solutions tailored for industry-specific workflows and digital transformation.
            </p>
          </ScrollReveal>

          {/* Clean Responsive Reference Grid with Hover Reveal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {Object.values(INDUSTRIES).map((ind, i) => (
              <ScrollReveal key={i} className="group relative rounded-[24px] md:rounded-[32px] overflow-hidden aspect-[4/5] sm:aspect-[3/4] shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <img src={ind.img} alt={ind.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col justify-end h-full z-20">
                  <div className="transform transition-transform duration-500">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-4 md:w-6 h-[2px] md:h-[3px] bg-blue-500 shrink-0"></div>
                      <h3 className="text-xl md:text-2xl font-black text-white leading-tight drop-shadow-md">{ind.title}</h3>
                    </div>
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500">
                      <div className="overflow-hidden">
                        <p className="text-white/80 text-[11px] md:text-xs font-medium leading-relaxed pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-4 md:line-clamp-5">
                          {ind.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>



        </div>
      </section>

      {/* 7. PREMIUM CTA SECTION */}
      <section className="py-32 md:py-40 relative z-10 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <motion.div
          whileInView={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          viewport={{ once: false }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/30 blur-[80px] rounded-full"
        />
        <motion.div
          whileInView={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          viewport={{ once: false }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-400/20 blur-[80px] rounded-full"
        />

        {/* Floating blue particles (Removed for performance) */}

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[48px] p-12 md:p-24 shadow-2xl text-center relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
                Have a Product <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Idea in Mind?</span>
              </h2>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 w-full">
                <button className="w-full sm:w-auto group relative px-8 py-4 sm:px-10 sm:py-5 bg-white text-slate-900 rounded-full font-bold text-lg sm:text-xl overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                  Discuss Your Idea <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
                <button className="w-full sm:w-auto px-8 py-4 sm:px-10 sm:py-5 rounded-full font-bold text-lg sm:text-xl text-white border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all flex items-center justify-center">
                  Contact Us
                </button>
              </div>

              {/* Floating badges */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                {['Production Ready Code', '99.9% Uptime', 'Source Code Ownership', 'Post Launch Support'].map((pill, i) => (
                  <span key={i} className="px-5 py-2.5 bg-white/5 text-blue-200 border border-white/10 rounded-full text-sm font-semibold tracking-wide flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan-400" /> {pill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

export default Products;
