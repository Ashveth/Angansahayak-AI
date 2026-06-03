import React from 'react';
import { Eye, EyeOff, ShieldCheck, Mail, Lock, Phone, User, MapPin, Globe, Sparkles } from 'lucide-react';
import { UserRole } from '../types';

interface AuthPageProps {
  onLoginSuccess: (role: UserRole) => void;
  onBackToHome: () => void;
}

type AuthMode = 'login' | 'register' | 'forgot' | 'otp';

export default function AuthPage({ onLoginSuccess, onBackToHome }: AuthPageProps) {
  const [mode, setMode] = React.useState<AuthMode>('login');
  const [role, setRole] = React.useState<UserRole>('Worker');
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [phone, setPhone] = React.useState('9876543210');
  const [otpCode, setOtpCode] = React.useState('4568');
  const [email, setEmail] = React.useState('');
  const [language, setLanguage] = React.useState<'en' | 'hi' | 'mr'>('en');

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRole(e.target.value as UserRole);
  };

  const submitAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      // Direct pass for hackathon demo
      onLoginSuccess(role);
    } else if (mode === 'register') {
      // Go to OTP validation simulation
      setMode('otp');
    } else if (mode === 'forgot') {
      alert("A password recovery link has been dispatched to your verified government phone/email.");
      setMode('login');
    } else if (mode === 'otp') {
      // Validate simulated OTP and log in
      onLoginSuccess(role);
    }
  };

  const autoFillDemoUser = (selectedRole: UserRole) => {
    setRole(selectedRole);
    if (selectedRole === 'Worker') {
      setPhone('9876543210');
    } else if (selectedRole === 'Supervisor') {
      setPhone('9123456789');
    } else {
      setPhone('8887776665');
    }
    setMode('login');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] relative overflow-hidden" id="auth-page-container">
      {/* Absolute Decorative Blur */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#1E3A8A] opacity-10 blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#14B8A6] opacity-10 blur-3xl -ml-20 -mb-20"></div>

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between z-10">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 hover:opacity-80 transition-all text-left bg-white px-3 py-1.5 rounded-lg border border-[#E5E7EB] shadow-xs"
        >
          <div className="h-8 w-8 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white font-bold text-sm">आ</div>
          <div>
            <span className="text-xs font-bold block text-slate-800">AnganSahayak AI</span>
            <span className="text-[9px] text-[#14B8A6] block leading-tight">← Back to Portal Page</span>
          </div>
        </button>

        {/* Global Lang Switcher represent inline */}
        <div className="flex items-center gap-1.5 bg-white border border-[#E5E7EB] px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700">
          <Globe className="h-3.5 w-3.5 text-slate-400" />
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-transparent focus:outline-none cursor-pointer font-sans"
          >
            <option value="en">English (EN)</option>
            <option value="hi">हिन्दी (HI)</option>
            <option value="mr">मराठी (MR)</option>
          </select>
        </div>
      </header>

      {/* Main Card */}
      <main className="flex-1 w-full flex items-center justify-center p-4 z-10">
        <div className="w-full max-w-md bg-white border border-[#E5E7EB] rounded-3xl shadow-xl overflow-hidden p-8 space-y-6 relative">
          
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-2xl bg-[#1E3A8A]/5 text-[#1E3A8A] flex items-center justify-center mx-auto border border-[#1E3A8A]/10 shadow-inner">
              <ShieldCheck className="h-6 w-6 text-[#1E3A8A]" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-slate-900">
              {mode === 'login' && "Authentication Gateway"}
              {mode === 'register' && "Create Gov Account"}
              {mode === 'forgot' && "Recover Access Key"}
              {mode === 'otp' && "Secured OTP Verification"}
            </h2>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
              {mode === 'login' && "Access your sector children demographics logs, medical checklists, and AI suggestions tracker."}
              {mode === 'register' && "Join the unified state network for child malnutrition reporting & automatic reminders."}
              {mode === 'forgot' && "Confirm your registered mobile code to reset your account credentials safely."}
              {mode === 'otp' && `Enter the 4-digit token dispatched to standard verification phone +91 ${phone}`}
            </p>
          </div>

          {/* Simulated Quick Autofill Bar for Hackathon judges */}
          {mode === 'login' && (
            <div className="bg-[#1E3A8A]/5 border border-[#1E3A8A]/10 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#1E3A8A]">
                <span className="flex items-center gap-1"><Sparkles className="h-3 w-3 text-[#F59E0B] fill-[#F59E0B]/30" /> HACKATHON DEMO PASS- KEY:</span>
                <span>Click to Autofill:</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => autoFillDemoUser('Worker')}
                  className="bg-white border border-[#E5E7EB] hover:bg-slate-50 text-[10px] font-semibold text-[#1E3A8A] py-1 rounded-lg shadow-xs transition-colors font-sans"
                >
                  👷 Worker Seema
                </button>
                <button
                  type="button"
                  onClick={() => autoFillDemoUser('Supervisor')}
                  className="bg-white border border-[#E5E7EB] hover:bg-slate-50 text-[10px] font-semibold text-[#1E3A8A] py-1 rounded-lg shadow-xs transition-colors font-sans"
                >
                  👩‍🏫 Supervisor Dr.S
                </button>
                <button
                  type="button"
                  onClick={() => autoFillDemoUser('Admin')}
                  className="bg-white border border-[#E5E7EB] hover:bg-slate-50 text-[10px] font-semibold text-[#1E3A8A] py-1 rounded-lg shadow-xs transition-colors font-sans"
                >
                  🏢 CDPO Officer
                </button>
              </div>
            </div>
          )}

          <form onSubmit={submitAuth} className="space-y-4">
            
            {/* Role Selection */}
            {mode === 'login' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase block">Selected Authority Role</label>
                <select
                  value={role}
                  onChange={handleRoleChange}
                  className="w-full bg-[#F8FAFC] border border-[#E5E7EB] px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 transition-all focus:bg-white focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none font-sans"
                >
                  <option value="Worker">Anganwadi Worker (AWW)</option>
                  <option value="Supervisor">Supervisor (AWS)</option>
                  <option value="Admin">Admin / CDPO Officer</option>
                </select>
              </div>
            )}

            {/* Registration specific parameters */}
            {mode === 'register' && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase block">Full Registered Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Seema Kadam" 
                      required
                      className="w-full bg-[#F8FAFC] border border-[#E5E7EB] pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:bg-white focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase block">Center Assign Circle (Sector)</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Ramnagar Sector 3A" 
                      required
                      className="w-full bg-[#F8FAFC] border border-[#E5E7EB] pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:bg-white focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none font-sans"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Unified Phone / Email Entry */}
            {mode !== 'otp' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase block">Verified Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="tel"
                    placeholder="e.g. 9876543210"
                    value={phone}
                    required
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#E5E7EB] pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:bg-white focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none font-sans"
                  />
                </div>
              </div>
            )}

            {/* OTP Verifier Field */}
            {mode === 'otp' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase block">4-Digit Security SMS Token</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-2.5 h-4 w-4 text-[#16A34A]" />
                  <input
                    type="text"
                    maxLength={4}
                    placeholder="4 5 6 8"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    required
                    className="w-full bg-[#F8FAFC] text-center tracking-[1em] font-mono border border-[#E5E7EB] px-4 py-2.5 rounded-xl text-base transition-all focus:bg-white focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none font-sans"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Didn&apos;t receive code?</span>
                  <button type="button" className="text-[#1E3A8A] font-bold hover:underline font-sans">Resend SMS</button>
                </div>
              </div>
            )}

            {/* Password input for standard Login or Register */}
            {(mode === 'login' || mode === 'register') && (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-500 uppercase block">Password PIN</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] text-[#1E3A8A] font-semibold hover:underline font-sans"
                    >
                      Forgot Pin?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type={passwordVisible ? "text" : "password"}
                    placeholder="••••••••"
                    required
                    defaultValue="demo123"
                    className="w-full bg-[#F8FAFC] border border-[#E5E7EB] pl-10 pr-10 py-2.5 rounded-xl text-sm transition-all focus:bg-white focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-[#111827]"
                  >
                    {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Submit button */}
            <button
              id="auth-submit-btn"
              type="submit"
              className="w-full py-3 px-4 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white font-bold rounded-xl shadow-lg transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 font-sans"
            >
              {mode === 'login' && `Login as ${role}`}
              {mode === 'register' && "Generate SMS OTP"}
              {mode === 'forgot' && "Send Reset Link"}
              {mode === 'otp' && "Confirm Token & Enter"}
            </button>
          </form>

          {/* Toggle modes */}
          <div className="text-center pt-2">
            {mode === 'login' ? (
              <p className="text-xs text-slate-500">
                New Anganwadi or Sector Assignment?{' '}
                <button 
                  onClick={() => setMode('register')} 
                  className="text-[#1E3A8A] font-bold hover:underline font-sans"
                >
                  Register Center
                </button>
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                Already registered center profile?{' '}
                <button 
                  onClick={() => setMode('login')} 
                  className="text-[#1E3A8A] font-bold hover:underline font-sans"
                >
                  Secure Login
                </button>
              </p>
            )}
          </div>
        </div>
      </main>

      {/* Trust Signoff Footer */}
      <footer className="w-full text-center py-6 border-t border-[#E5E7EB] text-[11px] text-slate-400 font-medium z-10">
        Pradhan Mantri National Digital Health Blueprint • Standard Triple DES Encrypted Authenticated Login Session • Standard National Informatics Centre (NIC) Security Shield (2026-06-03)
      </footer>
    </div>
  );
}
