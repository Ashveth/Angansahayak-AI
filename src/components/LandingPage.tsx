import React from 'react';
import { 
  Heart, Shield, Sparkles, Clock, CheckCircle, BarChart3, 
  ChevronRight, ArrowRight, BookOpen, Star, HelpCircle, 
  MessageSquare, UserCheck, Users, Activity
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onGoToLogin: () => void;
}

export default function LandingPage({ onGetStarted, onGoToLogin }: LandingPageProps) {
  const [activeFAQ, setActiveFAQ] = React.useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const faqData = [
    {
      q: "How does AnganSahayak AI reduce paperwork?",
      a: "By allowing workers to log records on-the-go via a mobile-friendly portal. The platform automatically compiles immunization dates, growth trends, and supplementary food logs into reports approved by the Integrated Child Development Services (ICDS) standard."
    },
    {
      q: "Is an internet connection required at all times?",
      a: "No! The platform features an offline-sync state. You can record daily attendance, weight tracking, and vaccination updates locally. Once you are near a cellular network, it automatically synchronizes with the Poshan Tracker database."
    },
    {
      q: "How does the AI Assistant help workers who aren't tech-savvy?",
      a: "AnganSahayak AI supports voice-based audio input and understands regional languages (Hindi and Marathi). Workers can simply tap the microphone and ask questions or log updates verbally."
    },
    {
      q: "Are the growth assessments scientifically validated?",
      a: "Yes. The system uses the official World Health Organization (WHO) Growth Standards to categorize child nutrition statuses into Normal, Moderate (MAM), and Severe (SAM) Acute Malnutrition."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-[#14B8A6]/20 selection:text-[#111827] font-sans" id="landing-page-root">
      {/* Navigation Header */}
      <nav className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50 px-4 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-[#1E3A8A] flex items-center justify-center text-white font-heading font-bold text-xl shadow-md border-2 border-[#14B8A6]">
              आ
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-[#111827] tracking-tight block">AnganSahayak AI</span>
              <span className="text-[10px] text-[#14B8A6] font-semibold tracking-wide uppercase">Gov-Tech Empowerment</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6B7280]">
            <a href="#features" className="hover:text-[#1E3A8A] transition-colors">Features</a>
            <a href="#impact" className="hover:text-[#1E3A8A] transition-colors">National Impact</a>
            <a href="#faq" className="hover:text-[#1E3A8A] transition-colors">FAQs</a>
          </div>
          <div className="flex items-center gap-3">
            <button 
              id="landing-login-btn"
              onClick={onGoToLogin}
              className="px-4 py-2 text-sm font-semibold text-[#6B7280] hover:text-[#1E3A8A] hover:bg-[#F8FAFC] rounded-lg transition-all"
            >
              Sign In
            </button>
            <button 
              id="landing-signup-btn"
              onClick={onGetStarted}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1.5"
            >
              Get Started <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="overflow-hidden bg-gradient-to-b from-white to-[#F8FAFC] pt-16 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-[#F1F5F9] border border-[#14B8A6]/20 text-[#1E3A8A] px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E0B] fill-[#F59E0B]/30" />
              Empowering Anganwadi Workers with Smart AI Support
            </div>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#111827] leading-[1.15] tracking-tight">
              Reduce Administrative Burden. <br/>
              <span className="text-[#1E3A8A] relative">
                Improve Child Outcomes
              </span> <br />
              With Digital AI Assistance.
            </h1>
            <p className="text-[#6B7280] text-lg sm:text-xl leading-relaxed max-w-xl">
              AnganSahayak AI helps dedicated grassroots workers spend less time filling registers and more time caring for infants, planning home visits, and improving community health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-get-started"
                onClick={onGetStarted}
                className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white font-semibold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Launch Platform Portal <ArrowRight className="h-5 w-5" />
              </button>
              <button
                id="hero-demo"
                onClick={onGoToLogin}
                className="border-2 border-[#E5E7EB] hover:border-slate-300 bg-white text-[#111827] font-semibold text-base px-6 py-4 rounded-xl hover:bg-[#F8FAFC] transition-all flex items-center justify-center gap-2"
              >
                Mock Demo Mode
              </button>
            </div>

            {/* Micro badges */}
            <div className="flex flex-wrap items-center gap-6 pt-6 text-sm text-[#6B7280]">
              <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-[#16A34A] fill-[#16A34A]/10" /> Ministry Standard Compliant</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#16A34A] fill-[#16A34A]/10" /> Saves 15+ Hours Weekly</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#14B8A6] to-[#1E3A8A] opacity-20 blur-xl"></div>
            <div className="relative bg-white border border-[#E5E7EB] rounded-3xl shadow-2xl p-6 overflow-hidden">
              {/* Dashboard preview card visual with mock data */}
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#DC2626] animate-pulse"></div>
                  <span className="text-xs font-mono font-semibold text-[#6B7280]">POSHAN ANALYTICS WORKSPACE</span>
                </div>
                <span className="text-xs font-bold text-[#1E3A8A] bg-[#1E3A8A]/5 px-2 py-0.5 rounded-full">AW-Ramnagar A</span>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-[#E5E7EB]">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#6B7280] block">Children Enrolled</span>
                    <span className="text-xl font-bold font-heading text-[#111827]">48</span>
                    <span className="text-[10px] text-[#16A34A] block font-medium">100% VHSND Covered</span>
                  </div>
                  <div className="bg-[#DC2626]/5 p-3 rounded-xl border border-[#DC2626]/10">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#DC2626] block">Severe Risk (SAM)</span>
                    <span className="text-xl font-bold font-heading text-[#DC2626]">03</span>
                    <span className="text-[10px] text-[#DC2626] block font-medium">Auto AI Notified</span>
                  </div>
                </div>

                {/* AI Interactive response mock block */}
                <div className="bg-[#1E3A8A] text-white rounded-2xl p-4 gap-3 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-10">
                    <Sparkles className="h-32 w-32" />
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-6 w-6 rounded-full bg-[#14B8A6] flex items-center justify-center text-white font-bold text-xs shrink-0 mt-0.5">ai</div>
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold block text-[#14B8A6]">AnganSahayak AI Recommendation</span>
                      <p className="text-[11px] text-white/90 leading-relaxed font-sans">
                        &quot;For Arjun Sharma (18m, SAM), introduce high-calorie sprouted ragi kanji cooked with iron-rich jaggery. Scheduled bi-weekly home health visit on Wed 3rd.&quot;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Attendance simulation strip */}
                <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E5E7EB]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#111827]">Daily Preschool Roster Demo</span>
                    <span className="text-[10px] text-[#6B7280]">Today, June 3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <span className="h-5 w-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                      <span className="text-xs font-semibold">Arjun</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="h-5 w-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                      <span className="text-xs font-semibold">Ananya</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="h-5 w-5 rounded-full bg-[#DC2626]/80 text-white flex items-center justify-center text-[10px] font-bold">✗</span>
                      <span className="text-xs font-semibold">Karan</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Impact Numbers Bar */}
      <section className="bg-[#1E3A8A] text-white py-12 px-4 shadow-inner" id="impact">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-heading font-extrabold text-[#14B8A6] block">1.2M+</span>
            <span className="text-xs text-white/80 font-semibold uppercase tracking-wider block">Children Monitored</span>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-heading font-extrabold text-[#14B8A6] block font-sans">45,000+</span>
            <span className="text-xs text-white/80 font-semibold uppercase tracking-wider block">Reports Automated</span>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-heading font-extrabold text-[#14B8A6] block">15 Hrs</span>
            <span className="text-xs text-white/80 font-semibold uppercase tracking-wider block">Saved per Worker/Wk</span>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-heading font-extrabold text-[#14B8A6] block">98.4%</span>
            <span className="text-xs text-white/80 font-semibold uppercase tracking-wider block">Vaccine Tracing Sync</span>
          </div>
          <div className="col-span-2 md:col-span-1 space-y-1">
            <span className="text-3xl sm:text-4xl font-heading font-extrabold text-[#14B8A6] block">12 Districts</span>
            <span className="text-xs text-white/80 font-semibold uppercase tracking-wider block">Active Gov Pilots</span>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 px-4 max-w-7xl mx-auto" id="features">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A] bg-[#1E3A8A]/5 px-3 py-1 rounded-full">Core Capability Modules</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#111827]">
            A Complete Tech Ecosystem for Grassroots Health Support
          </h2>
          <p className="text-[#6B7280]">
            Engineered with extreme care to balance complexity with effortless utility. Every task takes no more than 2 taps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#1E3A8A]/5 text-[#1E3A8A] flex items-center justify-center shrink-0">
              <Users className="h-6 w-6 text-[#1E3A8A]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Child Demographics</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Maintains full digital rosters of children in the section, age distribution, guardian records, and photo uploads easily.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#14B8A6]/5 text-[#14B8A6] flex items-center justify-center shrink-0">
              <Activity className="h-6 w-6 text-[#14B8A6]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Nutrition Analytics</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Track WHO height & weight metrics automatically. Instantly flags SAM and MAM malnutrition risk levels with graphical trends.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#16A34A]/5 text-[#16A34A] flex items-center justify-center shrink-0">
              <Clock className="h-6 w-6 text-[#16A34A]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Home Visit Planner</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Prioritizes visits based on stunting, vaccine lag, or recent illnesses. Smart notifications alert workers about immediate visits.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#DC2626]/5 text-[#DC2626] flex items-center justify-center shrink-0">
              <Shield className="h-6 w-6 text-[#DC2626]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Vaccine Defaulter Alert</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Dynamic tracking of required vaccines based on children age. Allows queueing automatic regional voice alert reminders to parents.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#1E3A8A]/5 text-[#1E3A8A] flex items-center justify-center shrink-0">
              <BookOpen className="h-6 w-6 text-[#1E3A8A]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">On-Tap Attendance</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Record class lists in less than 30 seconds with simple touch grid fields. Features daily snack distribution ledger tracker.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#F59E0B]/5 text-[#F59E0B] flex items-center justify-center shrink-0">
              <Sparkles className="h-6 w-6 text-[#F59E0B]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Conversational AI</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Our regional-enabled assistant replies with tailored local recipes and stunting diagnostics in English, Hindi, and Marathi.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#14B8A6]/5 text-[#14B8A6] flex items-center justify-center shrink-0">
              <BarChart3 className="h-6 w-6 text-[#14B8A6]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Government Reports</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Auto-generate complex Month Progress Reports (MPR) conforming directly to ICDS structural templates, ready to export and print.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:shadow-xl hover:border-slate-200 transition-all space-y-4">
            <div className="h-12 w-12 rounded-xl bg-[#16A34A]/5 text-[#16A34A] flex items-center justify-center shrink-0">
              <MessageSquare className="h-6 w-6 text-[#16A34A]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#111827]">Immediate Alert Hub</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              Dynamic triage dashboard compiling all extreme malnutrition alarms, persistent absentees, and vaccination dropouts instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-100 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900 tracking-widest block font-mono">Grassroots Endorsement</span>
            <h2 className="text-3xl font-heading font-bold text-slate-900">Trusted by Workers, Validated by Officers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-xs space-y-4 border border-slate-200">
              <div className="flex gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                &quot;Earlier I spent every evening writing three registers for vaccines, attendance, and MAM children. Now I record everything on my phone during the session, and it registers automatically. It has given me peace of mind.&quot;
              </p>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Seema Kadam</h4>
                <span className="text-xs text-slate-500">Anganwadi Worker, Ramnagar Center A</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xs space-y-4 border border-slate-200">
              <div className="flex gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                &quot;The automatic AI advice is customized using low-cost Indian foods like ragi, jaggery, and drumsticks. Mothers find the suggestions very easy to prepare, and we have seen a 14% drop in severe stunting in our sector.&quot;
              </p>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Dr. Sunitha Deshpande</h4>
                <span className="text-xs text-slate-500">Supervisor & Supervisor Health Consultant, ICDS Maharashtra</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xs space-y-4 border border-slate-200">
              <div className="flex gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                &quot;The reports compiled by AnganSahayak conform exactly to official POSHAN Tracker formats. This reduces verification workloads. I can inspect stunting statistics and progress logs across my entire sector with a single tap.&quot;
              </p>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Mr. R. K. Shinde</h4>
                <span className="text-xs text-slate-500">Child Development Project Officer (CDPO)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQ */}
      <section className="py-20 px-4 max-w-4xl mx-auto" id="faq">
        <div className="text-center space-y-4 mb-12">
          <ChevronRight className="h-8 w-8 text-blue-900 mx-auto transform rotate-90" />
          <h2 className="text-3xl font-heading font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-slate-500 text-sm">Everything you need to know about implementing AnganSahayak AI in your sector.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full text-left px-6 py-4 font-semibold text-slate-800 hover:bg-slate-50 flex items-center justify-between text-base"
              >
                <span>{faq.q}</span>
                <HelpCircle className={`h-5 w-5 text-slate-400 shrink-0 transform transition-transform ${activeFAQ === idx ? 'rotate-180 text-blue-650' : ''}`} />
              </button>
              {activeFAQ === idx && (
                <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-50 bg-slate-50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Redundant Gov Trust Notice */}
      <section className="bg-blue-100 text-blue-900 border-y border-blue-200 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-blue-900 shrink-0" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Secure Data Protocol • Complies with ICDS Growth Indicators • Hosted on Secure Government-Grade Cloud Architecture
            </p>
          </div>
          <button 
            onClick={onGetStarted}
            className="text-xs font-bold underline hover:text-blue-950 transition-all"
          >
            Read Privacy Terms & Legal Blueprint →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-700 flex items-center justify-center text-white font-heading font-bold text-base">
                आ
              </div>
              <span className="font-heading font-bold text-white text-base">AnganSahayak AI</span>
            </div>
            <p className="text-xs leading-relaxed">
              Empowering grassroots child nutrition, health screening and pre-school automation using modern design & artificial intelligence.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Quick Links</h4>
            <ul className="space-y-1 text-xs">
              <li><a href="#features" className="hover:text-white transition-all">Feature Demos</a></li>
              <li><a href="#impact" className="hover:text-white transition-all">National Coverage Metrics</a></li>
              <li><a href="#faq" className="hover:text-white transition-all">Help Centers</a></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Secure Hosting</h4>
            <p className="text-xs leading-relaxed">
              Integrates directly with state specific Women & Child Development (WCD) database schemas.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Contact & Support</h4>
            <p className="text-xs">
              Email: tech.wcd@gov.in <br/>
              Support Center Toll-Free: 1800-POSHAN
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} Ministry of Women and Child Development Tech Accelerator. All rights reserved.</span>
          <div className="flex gap-4 mt-3 sm:mt-0">
            <a href="#" className="hover:text-slate-350">Privacy Guidelines</a>
            <a href="#" className="hover:text-slate-350">Terms of Care</a>
            <a href="#" className="hover:text-slate-350">Aadhaar Consent Specs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
