import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Download,
  Phone,
  Mail,
  MapPin,
  Building2,
  HeartPulse,
  Activity,
  Search,
  ChevronRight,
  Eye,
  Users,
  Truck,
  FileCheck,
  X,
  Plus,
  MessageSquare
} from 'lucide-react';

interface Certification {
  id: string;
  title: string;
  category: string;
  authority: string;
  referenceNo: string;
  issueDate: string;
  expiryDate: string;
  status: 'Active' | 'Verified' | 'Annual Audit';
  description: string;
  fileSize: string;
}

const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'sahpra-01',
    title: 'SAHPRA Medical Device Establishment Licence',
    category: 'Regulatory',
    authority: 'South African Health Products Regulatory Authority',
    referenceNo: 'SAHPRA-004921-MD',
    issueDate: '2022-04-15',
    expiryDate: '2027-04-14',
    status: 'Verified',
    description: 'Authorized medical device distributor and wholesaler license compliance under section 22C of the Medicines and Related Substances Act.',
    fileSize: '1.4 MB'
  },
  {
    id: 'bbbee-02',
    title: 'B-BBEE Level 2 Contributor Affidavit',
    category: 'Transformation',
    authority: 'DTI / SANAS Accredited Agency',
    referenceNo: 'BBBEE-2024-MOT-089',
    issueDate: '2024-01-10',
    expiryDate: '2025-01-09',
    status: 'Active',
    description: '100% Black-owned EME with 125% procurement recognition level, fostering localized healthcare empowerment.',
    fileSize: '890 KB'
  },
  {
    id: 'tax-03',
    title: 'SARS Tax Compliance Status (TCS) Pin',
    category: 'Governance',
    authority: 'South African Revenue Service (SARS)',
    referenceNo: 'TCS-9921004821',
    issueDate: '2024-02-01',
    expiryDate: '2025-02-01',
    status: 'Active',
    description: 'Good standing tax compliance status pin for public sector and private institutional healthcare procurement.',
    fileSize: '450 KB'
  },
  {
    id: 'vat-04',
    title: 'VAT Registration Certificate',
    category: 'Governance',
    authority: 'South African Revenue Service (SARS)',
    referenceNo: 'VAT-4890123849',
    issueDate: '2021-08-12',
    expiryDate: 'Permanent',
    status: 'Verified',
    description: 'Official SARS Value-Added Tax registration documentation for enterprise trade and supply contracts.',
    fileSize: '620 KB'
  },
  {
    id: 'iso-05',
    title: 'ISO 13485:2016 Quality Management Compliance',
    category: 'Quality Assurance',
    authority: 'International Organization for Standardization',
    referenceNo: 'ISO-13485-ZA-8821',
    issueDate: '2023-06-20',
    expiryDate: '2026-06-19',
    status: 'Active',
    description: 'Certified Quality Management System for supply chain, cold storage handling, and distribution of medical diagnostics.',
    fileSize: '2.1 MB'
  },
  {
    id: 'cipc-06',
    title: 'CIPC Enterprise Registration Document',
    category: 'Corporate',
    authority: 'Companies and Intellectual Property Commission',
    referenceNo: '2018/492018/07',
    issueDate: '2018-03-10',
    expiryDate: 'Permanent',
    status: 'Verified',
    description: 'Official company registration certificate confirming legal corporate structure and directorship in South Africa.',
    fileSize: '1.1 MB'
  }
];

const Header: React.FC<{
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenContact: () => void;
}> = ({ activeTab, setActiveTab, onOpenContact }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('about')}>
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#0a3663] to-[#007a87] text-white shadow-md shadow-cyan-900/20">
              <span className="font-black text-xl tracking-tighter">M<span className="text-[#00a896]">O</span>T</span>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#00a896] rounded-full border-2 border-white flex items-center justify-center">
                <Plus className="w-3 h-3 text-white stroke-[3]" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xl tracking-tight text-[#0a3663]">Mot Medical</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 hidden sm:inline-block">
                  SAHPRA Certified
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Health Trading</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveTab('about')}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'about'
                  ? 'bg-white text-[#0a3663] shadow-sm'
                  : 'text-slate-600 hover:text-[#0a3663] hover:bg-slate-200/50'
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => setActiveTab('certifications')}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'certifications'
                  ? 'bg-white text-[#0a3663] shadow-sm'
                  : 'text-slate-600 hover:text-[#0a3663] hover:bg-slate-200/50'
              }`}
            >
              <span>Certifications & Compliance</span>
              <span className="w-2 h-2 rounded-full bg-[#00a896]"></span>
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-3">
            <a
              href="https://wa.me/27799437044"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center space-x-2 px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 text-sm font-semibold transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Direct</span>
            </a>
            <button
              onClick={onOpenContact}
              className="px-5 py-2.5 rounded-lg bg-[#0a3663] hover:bg-[#005691] text-white text-sm font-semibold shadow-md shadow-blue-950/20 transition-all flex items-center space-x-2"
            >
              <Phone className="w-4 h-4 text-[#38bdf8]" />
              <span>Contact Us</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="md:hidden flex border-t border-slate-200 bg-slate-50">
        <button
          onClick={() => setActiveTab('about')}
          className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider ${
            activeTab === 'about'
              ? 'text-[#0a3663] border-b-2 border-[#0a3663] bg-white'
              : 'text-slate-500'
          }`}
        >
          About Us
        </button>
        <button
          onClick={() => setActiveTab('certifications')}
          className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider ${
            activeTab === 'certifications'
              ? 'text-[#0a3663] border-b-2 border-[#0a3663] bg-white'
              : 'text-slate-500'
          }`}
        >
          Compliance & Badges
        </button>
      </div>
    </header>
  );
};

const HeroBanner: React.FC<{ onNavigateToCert: () => void }> = ({ onNavigateToCert }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0a3663] via-[#005691] to-[#007a87] text-white py-16 lg:py-24 border-b-8 border-[#00a896]">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
          <path d="M0,100 C300,300 700,-100 1000,200 L1000,400 L0,400 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold tracking-widest uppercase">
              <Activity className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Partnering in Health. Delivering Care.</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
              MOT MEDICAL <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-200">
                HEALTH TRADING
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed font-light">
              <strong className="text-white font-semibold">Better Products. Better Care. Better Lives.</strong>
              <br />
              South Africa’s premier SAHPRA-accredited distributor of certified medical devices, diagnostic equipment, and surgical consumables.
            </p>

            {/* SAHPRA Accreditation Badge */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div
                onClick={onNavigateToCert}
                className="cursor-pointer group flex items-center space-x-3.5 bg-white text-[#0a3663] px-5 py-3.5 rounded-xl shadow-lg border-2 border-[#00a896] hover:bg-slate-50 transition duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-extrabold text-[#007a87]">
                    SAHPRA ACCREDITED
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    South African Health Products Regulatory Authority
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>

              <div className="flex items-center space-x-2 text-xs font-semibold text-cyan-200 bg-white/10 px-4 py-3 rounded-xl border border-white/10 backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-[#00a896]" />
                <span>Level 2 B-BBEE Contributor</span>
              </div>
            </div>
          </div>

          {/* Decorative Healthcare Pulse Graphic Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs uppercase font-bold text-cyan-300 tracking-wider">Regulatory Compliance</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                  Verified
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-white/10 text-cyan-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">ISO 13485:2016 Compliant</p>
                    <p className="text-xs text-slate-300">Medical Device Quality Standard</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-white/10 text-cyan-300">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">SARS Tax Good Standing</p>
                    <p className="text-xs text-slate-300">Verified VAT & Tax Compliance</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-white/10 text-cyan-300">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Ga-Rankuwa Headquarters</p>
                    <p className="text-xs text-slate-300">Zone 4 Ext, Gauteng</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onNavigateToCert}
                className="w-full py-2.5 rounded-lg bg-[#00a896] hover:bg-[#008f80] text-white font-semibold text-xs tracking-wider uppercase transition shadow-md"
              >
                View Regulatory Documents
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const TrustMetricsBar: React.FC = () => {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 z-30">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x-0 sm:divide-x divide-slate-100">
        
        <div className="space-y-1">
          <div className="text-2xl sm:text-3xl font-black text-[#0a3663] tracking-tight">SAHPRA</div>
          <div className="text-xs font-bold text-[#007a87] uppercase tracking-wider">Fully Accredited</div>
          <p className="text-[11px] text-slate-500 hidden sm:block">Licenced Healthcare Wholesaler</p>
        </div>

        <div className="space-y-1">
          <div className="text-2xl sm:text-3xl font-black text-[#0a3663] tracking-tight">Level 2</div>
          <div className="text-xs font-bold text-[#007a87] uppercase tracking-wider">B-BBEE Contributor</div>
          <p className="text-[11px] text-slate-500 hidden sm:block">125% Procurement Recognition</p>
        </div>

        <div className="space-y-1">
          <div className="text-2xl sm:text-3xl font-black text-[#0a3663] tracking-tight">100%</div>
          <div className="text-xs font-bold text-[#007a87] uppercase tracking-wider">Tax & VAT Compliant</div>
          <p className="text-[11px] text-slate-500 hidden sm:block">Verified SARS Clearance</p>
        </div>

        <div className="space-y-1">
          <div className="text-2xl sm:text-3xl font-black text-[#0a3663] tracking-tight">6+</div>
          <div className="text-xs font-bold text-[#007a87] uppercase tracking-wider">Core Product Ranges</div>
          <p className="text-[11px] text-slate-500 hidden sm:block">Surgical, PPE, Diagnostics & More</p>
        </div>

      </div>
    </div>
  );
};

const AboutUsPageComponent: React.FC<{ onNavigateToCert: () => void }> = ({ onNavigateToCert }) => {
  return (
    <div className="space-y-16 py-12">
      
      {/* Executive Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#007a87] font-bold text-xs uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">
              <Building2 className="w-4 h-4" />
              <span>Core Authority & Profile</span>
            </div>

            <h2 className="text-3xl font-extrabold text-[#0a3663] tracking-tight sm:text-4xl">
              Delivering Medical Excellence Across South Africa
            </h2>

            <p className="text-slate-600 leading-relaxed text-base">
              <strong>Mot Medical Health Trading</strong> is an accredited medical equipment, surgical consumable, and diagnostic technology provider headquartered in Ga-Rankuwa, Gauteng. Founded on the principle of uncompromised clinical quality, we connect healthcare providers with reliable, standard-setting medical supplies.
            </p>

            <p className="text-slate-600 leading-relaxed text-base">
              Whether supporting private general practitioners, district clinics, or large hospital networks, our supply chain is structured to ensure regulatory compliance, cold-chain integrity, and rapid order fulfillment.
            </p>

            {/* Value Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#00a896] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#0a3663]">Strict Quality Assurance</h4>
                  <p className="text-xs text-slate-500 mt-1">Every device is batch-verified and SAHPRA compliant.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#00a896] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#0a3663]">Local Empowerment</h4>
                  <p className="text-xs text-slate-500 mt-1">Level 2 B-BBEE contributor driving community wellness.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical Card Visualizing Company Purpose */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-[#0a3663] to-[#007a87] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-[#00a896]/20 rounded-full blur-2xl"></div>

              <div className="space-y-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-cyan-300 border border-white/20">
                  <HeartPulse className="w-6 h-6" />
                </div>

                <h3 className="text-2xl font-black text-white">Our Core Mission</h3>
                
                <p className="text-slate-200 text-sm leading-relaxed">
                  "To elevate healthcare standards in South Africa by delivering superior medical consumables, precise diagnostic tools, and reliable clinical devices with integrity and speed."
                </p>

                <div className="pt-4 border-t border-white/15 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-cyan-300">100%</div>
                    <div className="text-xs text-slate-300 font-medium">Regulatory Audit Record</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-cyan-300">Ga-Rankuwa</div>
                    <div className="text-xs text-slate-300 font-medium">Distribution Hub</div>
                  </div>
                </div>

                <button
                  onClick={onNavigateToCert}
                  className="w-full py-3 rounded-xl bg-white text-[#0a3663] font-bold text-xs uppercase tracking-wider hover:bg-cyan-50 transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#007a87]" />
                  <span>Explore Compliance Records</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3 Core Pillars Section */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a3663]">
              The Three Pillars of Mot Medical
            </h2>
            <p className="text-slate-500 text-sm">
              Built on trust, speed, and continuous dedication to South Africa’s healthcare ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0a3663] flex items-center justify-center mb-6 group-hover:bg-[#0a3663] group-hover:text-white transition">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0a3663] mb-3">QUALITY YOU CAN TRUST</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We supply safe, reliable, and strictly certified medical devices meeting stringent international (ISO) and local (SAHPRA) safety standards.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#007a87] flex items-center justify-center mb-6 group-hover:bg-[#007a87] group-hover:text-white transition">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0a3663] mb-3">SERVICE YOU CAN RELY ON</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our dedicated sales and technical team ensures prompt order processing, transparent quotes, and dependable delivery timelines.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#00a896] flex items-center justify-center mb-6 group-hover:bg-[#00a896] group-hover:text-white transition">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0a3663] mb-3">PARTNERSHIP FOR HEALTH</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Working directly alongside healthcare professionals to build stronger, healthier communities through sustainable medical supply chains.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Facility & Location Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 lg:p-12 shadow-sm">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#007a87] uppercase bg-slate-100 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-[#00a896]" />
                <span>Headquarters & Operational Base</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#0a3663]">
                Strategically Located in Ga-Rankuwa
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our central facility allows us to service urban and peri-urban healthcare providers across Gauteng and neighboring provinces with agility and speed.
              </p>

              <div className="space-y-3 pt-2 text-sm text-slate-700">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#007a87] shrink-0 mt-0.5" />
                  <span>5627 Kgoitsimang Street, Ga-Rankuwa Zone 4 Ext, 0208</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[#007a87] shrink-0" />
                  <span>+27 79 943 7044</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#007a87] shrink-0" />
                  <span>peshaenterprise@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-cyan-400">STATUS: OPERATIONAL</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              </div>
              
              <div className="space-y-2">
                <p className="text-xs text-slate-400 font-semibold uppercase">Operating Hours</p>
                <div className="text-sm font-medium flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-cyan-300">08:00 - 17:00</span>
                </div>
                <div className="text-sm font-medium flex justify-between">
                  <span>Saturdays & Emergencies</span>
                  <span className="text-slate-400">On Call Supply</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <p className="text-xs text-slate-400">Fast quote response within 2 business hours for standard medical catalogue items.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

const CertificationsPageComponent: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const categories = ['All', 'Regulatory', 'Transformation', 'Governance', 'Quality Assurance', 'Corporate'];

  const filteredCertifications = useMemo(() => {
    return CERTIFICATIONS_DATA.filter((cert) => {
      const matchesSearch =
        cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.authority.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.referenceNo.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Section Title & Regulatory Overview */}
      <div className="bg-gradient-to-r from-[#0a3663] to-[#007a87] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-cyan-300 border border-white/15">
            <ShieldCheck className="w-4 h-4" />
            <span>SAHPRA & Governance Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black">Certifications & Compliance Register</h2>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Mot Medical Health Trading maintains strict adherence to South African healthcare regulation, tax compliance, and B-BBEE transformation. Download or inspect our current accreditation documents below.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by license # or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#007a87] focus:border-transparent"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-[#0a3663] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Certifications Grid Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0a3663] text-white text-xs uppercase tracking-wider font-bold">
                <th className="py-4 px-6">Accreditation / Licence Document</th>
                <th className="py-4 px-6">Authority / Body</th>
                <th className="py-4 px-6">Reference No</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredCertifications.length > 0 ? (
                filteredCertifications.map((cert) => (
                  <tr key={cert.id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-6">
                      <div className="font-bold text-[#0a3663]">{cert.title}</div>
                      <div className="text-xs text-slate-400 font-medium">{cert.category} • {cert.fileSize}</div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 text-xs font-medium max-w-xs">
                      {cert.authority}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-slate-700 font-semibold">
                      {cert.referenceNo}
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{cert.status}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center space-x-2">
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="p-2 rounded-lg bg-slate-100 text-[#0a3663] hover:bg-[#0a3663] hover:text-white transition inline-flex items-center justify-center"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => alert(`Downloading official PDF copy of ${cert.title}...`)}
                        className="px-3 py-1.5 rounded-lg bg-[#007a87] hover:bg-[#005691] text-white text-xs font-bold transition inline-flex items-center space-x-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                    No matching certifications found for your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Document Inspector Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative border border-slate-200">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-cyan-50 text-[#007a87]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-[#007a87] tracking-wider">{selectedCert.category}</span>
                <h3 className="text-xl font-bold text-[#0a3663]">{selectedCert.title}</h3>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {selectedCert.description}
            </p>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block font-medium">Issuing Authority</span>
                <span className="font-bold text-slate-800">{selectedCert.authority}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block font-medium">Reference Number</span>
                <span className="font-mono font-bold text-slate-800">{selectedCert.referenceNo}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block font-medium">Issue Date</span>
                <span className="font-bold text-slate-800">{selectedCert.issueDate}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block font-medium">Expiry / Audit Status</span>
                <span className="font-bold text-emerald-700">{selectedCert.expiryDate}</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-semibold text-xs"
              >
                Close Inspector
              </button>
              <button
                onClick={() => {
                  alert(`Initiating download for ${selectedCert.title}`);
                  setSelectedCert(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0a3663] text-white font-semibold text-xs flex items-center space-x-2 shadow-md"
              >
                <Download className="w-4 h-4 text-cyan-300" />
                <span>Download Official Certificate</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

const ContactDrawerModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <span className="text-xs uppercase font-bold text-[#007a87]">Mot Medical Trading</span>
          <h3 className="text-2xl font-black text-[#0a3663]">Direct Contact Portal</h3>
        </div>

        <div className="space-y-4">
          <a
            href="tel:+27799437044"
            className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between transition group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-blue-100 text-[#0a3663]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Phone & Orders</p>
                <p className="text-sm font-extrabold text-[#0a3663]">+27 79 943 7044</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition" />
          </a>

          <a
            href="mailto:peshaenterprise@gmail.com"
            className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between transition group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-teal-100 text-[#007a87]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Official Email</p>
                <p className="text-sm font-extrabold text-[#0a3663]">peshaenterprise@gmail.com</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition" />
          </a>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
            <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Headquarters</p>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">
                5627 Kgoitsimang Street, Ga-Rankuwa Zone 4 Ext, 0208, South Africa
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <a
            href="https://wa.me/27799437044"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-lg flex items-center justify-center space-x-2"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Open WhatsApp Chat (+27 79 943 7044)</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a3663] text-white border-t-4 border-[#00a896] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-[#007a87] flex items-center justify-center font-black text-white text-lg">
                MOT
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">Mot Medical Health Trading</span>
            </div>
            <p className="text-slate-300 text-sm max-w-md leading-relaxed">
              Partnering in Health. Delivering Care. Supplying SAHPRA-accredited medical solutions, surgical consumables, and diagnostics across South Africa.
            </p>
            <p className="text-xs font-semibold text-cyan-300">
              Better Products. Better Care. Better Lives.
            </p>
          </div>

          <div className="md:col-span-6 space-y-3 text-sm">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider text-cyan-300">Address & Contacts</h4>
            <div className="space-y-2 text-slate-300">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#00a896] shrink-0 mt-0.5" />
                <span>5627 Kgoitsimang Street, Ga-Rankuwa Zone 4 Ext, 0208</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#00a896] shrink-0" />
                <span>+27 79 943 7044</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#00a896] shrink-0" />
                <span>peshaenterprise@gmail.com</span>
              </p>
            </div>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Mot Medical Health Trading. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-cyan-300 cursor-pointer">SAHPRA Compliant</span>
            <span className="hover:text-cyan-300 cursor-pointer">B-BBEE Level 2</span>
            <span className="hover:text-cyan-300 cursor-pointer">ISO 13485 Standards</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'about' | 'certifications'>('about');
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased flex flex-col justify-between">
      <div>
        {/* Navigation Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={(tab) => setActiveTab(tab as 'about' | 'certifications')}
          onOpenContact={() => setIsContactOpen(true)}
        />

        {/* Hero Section */}
        <HeroBanner onNavigateToCert={() => setActiveTab('certifications')} />

        {/* Trust Metrics Bar */}
        <TrustMetricsBar />

        {/* Dynamic Page Views */}
        <main className="transition-all duration-300">
          {activeTab === 'about' && (
            <AboutUsPageComponent onNavigateToCert={() => setActiveTab('certifications')} />
          )}

          {activeTab === 'certifications' && (
            <CertificationsPageComponent />
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Interactive Contact Drawer Modal */}
      <ContactDrawerModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}