import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Users, Clock, ShieldAlert, Sparkles, Plus, Search, 
  Filter, Calendar, CheckSquare, Bell, Send, User, ChevronRight, 
  MapPin, Check, X, Shield, Volume2, FileText, Download, Printer, 
  BookOpen, HelpCircle, LayoutGrid, Info, CheckCircle2, ChevronDown, 
  Settings, Globe, Activity, TrendingUp, RefreshCw, Layers
} from 'lucide-react';
import { Child, Alert, UserRole, AppState, VisitRecord, GrowthRecord } from '../types';
import { MOCK_CHILDREN, INITIAL_ALERTS, SCHEME_TEMPLATES, DESIGN_TOKENS } from '../data';

interface MainAppProps {
  userRole: UserRole;
  onLogout: () => void;
  language: 'en' | 'hi' | 'mr';
  setLanguage: (lang: 'en' | 'hi' | 'mr') => void;
}

export default function MainApp({ userRole, onLogout, language, setLanguage }: MainAppProps) {
  // Global React state backed by authentic mock data
  const [children, setChildren] = useState<Child[]>(MOCK_CHILDREN);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Searching & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('All');
  const [selectedNutrition, setSelectedNutrition] = useState('All');
  const [selectedGender, setSelectedGender] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Selected child state for detailed Profile Drawer view
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);

  // New Child Form Modal
  const [showAddChildModal, setShowAddChildModal] = useState(false);
  const [newChild, setNewChild] = useState({
    name: '',
    ageInMonths: 12,
    gender: 'Boy' as 'Boy' | 'Girl',
    guardianName: '',
    village: 'Ramnagar Sector A',
    phone: '',
    nutritionStatus: 'Normal' as 'Normal' | 'Moderate (MAM)' | 'Severe (SAM)'
  });

  // Home visit schedulers state
  const [visitNotesInput, setVisitNotesInput] = useState('');
  const [visitPurpose, setVisitPurpose] = useState('Routine Checkup');
  const [visitChildId, setVisitChildId] = useState('');

  // Auto Report Builder Selection
  const [selectedReportTemplate, setSelectedReportTemplate] = useState(SCHEME_TEMPLATES[0].id);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [reportProgress, setReportProgress] = useState(0);

  // AI assistant conversational state
  const [aiMessageInput, setAiMessageInput] = useState('');
  const [aiChatHistory, setAiChatHistory] = useState<any[]>([
    { role: 'assistant', content: "Hello Sunita! I'm your AnganSahayak AI. I can formulate tailored local recipes for at-risk infants or review vaccination calendars. Ask me anything in English, Hindi, or Marathi." }
  ]);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [voiceSimulating, setVoiceSimulating] = useState(false);

  // Real-time Child Profile Smart AI Diagnostic state
  const [activeAnalysis, setActiveAnalysis] = useState<string | null>(null);
  const [analyzingChildId, setAnalyzingChildId] = useState<string | null>(null);

  // Profile details sidebar collapsed representation
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Active village lists compiled dynamically
  const villages = ['All', 'Ramnagar Sector A', 'Sonapur Village', 'Ganesh Nagar Sector 3'];

  // Quick statistical metrics calculated from reactive state
  const totalChildrenCount = children.length;
  const normalCount = children.filter(c => c.nutritionStatus === 'Normal').length;
  const mamCount = children.filter(c => c.nutritionStatus === 'Moderate (MAM)').length;
  const samCount = children.filter(c => c.nutritionStatus === 'Severe (SAM)').length;
  
  // Pending Home visits
  const pendingVisitsCount = children.flatMap(c => c.visits).filter(v => v.status === 'Scheduled').length;

  // Language Dictionary Helper
  const dict = {
    en: {
      dashboard: "Dashboard",
      children: "Beneficiary Children",
      nutrition: "Nutrition Hub",
      attendance: "Preschool Attendance",
      visits: "Home Visits Planner",
      vaccinations: "Vaccination Hub",
      reports: "Report Automation",
      alerts: "Alert Center",
      aiAssistant: "AnganSahayak AI Workspace",
      analytics: "Analytics Suite",
      settings: "Profile & Settings",
      welcome: "Welcome back, Sunita Kadam",
      roleLabel: "Anganwadi Worker Portal",
      center: "Ramnagar Sector A Center",
      healthy: "Healthy Children",
      atRiskMAM: "At-Risk (MAM)",
      severeSAM: "Severe Warning (SAM)",
      searchPlaceholder: "Search child by name or phone...",
      addBen: "Register Child",
      quickActions: "Rapid Workflows"
    },
    hi: {
      dashboard: "डैशबोर्ड",
      children: "बच्चे और परिवार",
      nutrition: "पोषण निगरानी",
      attendance: "उपस्थिति पंजी",
      visits: "गृह भेंट योजना",
      vaccinations: "टीकाकरण ट्रैकर",
      reports: "रिपोर्ट संकलन",
      alerts: "चेतावनी केंद्र",
      aiAssistant: "आंगनसहायक एआई चर्चा",
      analytics: "जटिल विश्लेषण",
      settings: "सेटिंग्स व टोकन",
      welcome: "स्वागत है, सुनीता कदम",
      roleLabel: "आंगनवाड़ी कार्यकर्ता",
      center: "रामनगर सेक्टर ए केंद्र",
      healthy: "स्वस्थ बच्चे",
      atRiskMAM: "मध्यम कुपोषित (MAM)",
      severeSAM: "गंभीर कुपोषित (SAM)",
      searchPlaceholder: "बच्चे या अभिभावक का नाम खोजें...",
      addBen: "नया बच्चा पंजीकृत करें",
      quickActions: "त्वरित कार्यक्षमता"
    },
    mr: {
      dashboard: "डॅशबोर्ड",
      children: "लाभार्थी मुले",
      nutrition: "पोषण केंद्र",
      attendance: "दैनिक उपस्थिती",
      visits: "गृह भेट नियोजक",
      vaccinations: "लसीकरण केंद्र",
      reports: "स्वयंचलित अहवाल",
      alerts: "अलर्ट सेंटर",
      aiAssistant: "आंगनसहायक एआय संवाद",
      analytics: "प्रगती चार्ट",
      settings: "सेटिंग्ज / प्रोफाईल",
      welcome: "स्वागत आहे, सुनिता कदम",
      roleLabel: "अंगणवाडी सेविका",
      center: "रामनगर सेक्टर ए क्षेत्र",
      healthy: "सुदृढ मुले-मुली",
      atRiskMAM: "मध्यम कुपोषित (MAM)",
      severeSAM: "अति-कुपोषित (SAM)",
      searchPlaceholder: "मुलाचे नाव किंवा फोन नंबर शोधा...",
      addBen: "बाल नोंदणी",
      quickActions: "क्विक ॲक्शन्स"
    }
  };

  const activeDict = dict[language] || dict.en;

  // Sync / resolve local alert handler
  const resolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, resolved: true } : a));
  };

  // Add Child handler
  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChild.name || !newChild.guardianName) {
      alert("Please provide the basic Beneficiary Name and Guardian Name.");
      return;
    }

    const createdChild: Child = {
      id: `CH-00${children.length + 1}`,
      name: newChild.name,
      ageInMonths: Number(newChild.ageInMonths),
      gender: newChild.gender,
      guardianName: newChild.guardianName,
      village: newChild.village,
      phone: newChild.phone || "9999999999",
      registrationDate: new Date().toISOString().split('T')[0],
      nutritionStatus: newChild.nutritionStatus,
      growthHistory: [
        { date: new Date().toISOString().split('T')[0], weight: 9.2, height: 78.0, status: newChild.nutritionStatus }
      ],
      vaccinations: [
        { id: "V1", name: "BCG", dueDate: "2024-11-20", status: "Completed" },
        { id: "V2", name: "Pentavalent-1", dueDate: "2025-01-05", status: "Completed" },
        { id: "V3", name: "Rotavirus-1", dueDate: "2025-01-05", status: "Completed" },
        { id: "V4", name: "MR 1st Dose", dueDate: "2025-08-15", status: "Due" }
      ],
      visits: [],
      attendance: {},
      foodAllocations: []
    };

    setChildren(prev => [createdChild, ...prev]);
    setShowAddChildModal(false);
    
    // Add positive tracking audit alert
    setAlerts(prev => [
      {
        id: `AL-NEW-${Date.now()}`,
        childId: createdChild.id,
        childName: createdChild.name,
        type: 'Missed Home Visit',
        priority: 'Low',
        description: `New registration completed for ${createdChild.name}. Standard home visit setup recommended in 30 days.`,
        date: new Date().toISOString().split('T')[0],
        resolved: false
      },
      ...prev
    ]);

    // reset
    setNewChild({
      name: '',
      ageInMonths: 12,
      gender: 'Boy',
      guardianName: '',
      village: 'Ramnagar Sector A',
      phone: '',
      nutritionStatus: 'Normal'
    });
  };

  // Schedule a new visit
  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitChildId) {
      alert("Please select a child to visit.");
      return;
    }

    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + 5);
    const dateStr = scheduledDate.toISOString().split('T')[0];

    setChildren(prev => prev.map(c => {
      if (c.id === visitChildId) {
        const newV: VisitRecord = {
          id: `VI-${Date.now()}`,
          date: dateStr,
          purpose: visitPurpose,
          notes: visitNotesInput,
          status: 'Scheduled',
          riskScore: c.nutritionStatus === 'Severe (SAM)' ? 'High' : c.nutritionStatus === 'Moderate (MAM)' ? 'Medium' : 'Low'
        };
        return {
          ...c,
          visits: [newV, ...c.visits]
        };
      }
      return c;
    }));

    setVisitNotesInput('');
    setVisitChildId('');
    alert(`Home visit successfully scheduled! Checked on calendar schedule for ${dateStr}.`);
  };

  // Toggle child attendances directly!
  const markAttendance = (childId: string, isPresent: boolean) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setChildren(prev => prev.map(c => {
      if (c.id === childId) {
        return {
          ...c,
          attendance: {
            ...c.attendance,
            [todayStr]: isPresent
          }
        };
      }
      return c;
    }));
  };

  // Trigger parent vaccine SMS notification queue
  const triggerSmsReminder = (childName: string, vaccine: string) => {
    alert(`📱 NATIONAL HEALTH SMS QUEUED:\n\nTo Parent/Guardian of ${childName}:\n"This is Anganwadi Center Ramnagar A. Your child's immunization for ${vaccine} is overdue. Please attend next Wednesday's VHSND Camp. Free health consultation."`);
  };

  // Interactive Report Builder progress bar trigger
  const generateDynamicReport = () => {
    setReportGenerated(false);
    setReportProgress(10);
    
    const interval = setInterval(() => {
      setReportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setReportGenerated(true);
          return 100;
        }
        return prev + 30;
      });
    }, 300);
  };

  // call real server-side AI Chat
  const triggerAiQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    
    const userMessage = { role: 'user', content: queryText };
    setAiChatHistory(prev => [...prev, userMessage]);
    setAiMessageInput('');
    setAiGenerating(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          history: aiChatHistory.slice(-5), // slide history
          lang: language
        })
      });

      const data = await response.json();
      if (data.response) {
        setAiChatHistory(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        setAiChatHistory(prev => [...prev, { role: 'assistant', content: "I encountered an issue getting feedback. Please check if your connection is stable." }]);
      }
    } catch (err) {
      console.error(err);
      setAiChatHistory(prev => [...prev, { role: 'assistant', content: "An error occurred. I failed to contact the AnganSahayak server." }]);
    } finally {
      setAiGenerating(false);
    }
  };

  // Voice simulator typing effect
  const simulateVoiceInput = () => {
    setVoiceSimulating(true);
    const mockAudioPhrases = {
      en: "How do I local feed an 18-month-old severely underweight child with native foods?",
      hi: "कुपोषित बच्चे के लिए पौष्टिक कम लागत वाला आहार क्या है?",
      mr: "नाचणी सत्व बाळ आहार कृती सांगा"
    };
    
    const term = mockAudioPhrases[language];
    let i = 0;
    const interval = setInterval(() => {
      if (i < term.length) {
        setAiMessageInput(prev => prev + term[i]);
        i++;
      } else {
        clearInterval(interval);
        setVoiceSimulating(false);
      }
    }, 45);
  };

  // Dynamic child analyser trigger (calls /api/ai/analyze-child)
  const autoAnalyseChildProfile = async (child: Child) => {
    setAnalyzingChildId(child.id);
    setActiveAnalysis(null);
    
    try {
      const response = await fetch('/api/ai/analyze-child', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child })
      });
      const data = await response.json();
      if (data.analysis) {
        setActiveAnalysis(data.analysis);
      } else {
        setActiveAnalysis("Unable to gather dynamic advice.");
      }
    } catch (err) {
      setActiveAnalysis("Server diagnostic connection failed. Displaying simulated backup profile reports instead.");
    } finally {
      setAnalyzingChildId(null);
    }
  };

  const selectedChild = children.find(c => c.id === selectedChildId);

  // Growth rates calculator for current child history (SVG Chart metrics)
  const getGrowthPercentages = (hist: GrowthRecord[]) => {
    if (hist.length < 2) return { weightChange: 0, heightChange: 0 };
    const initial = hist[0];
    const latest = hist[hist.length - 1];
    return {
      weightChange: parseFloat((latest.weight - initial.weight).toFixed(1)),
      heightChange: parseFloat((latest.height - initial.height).toFixed(1))
    };
  };

  // Standard interactive children filter
  const filteredChildren = children.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.guardianName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.phone.includes(searchQuery);
    const matchesVillage = selectedVillage === 'All' || c.village === selectedVillage;
    const matchesNutrition = selectedNutrition === 'All' || c.nutritionStatus === selectedNutrition;
    const matchesGender = selectedGender === 'All' || c.gender === selectedGender;
    
    return matchesSearch && matchesVillage && matchesNutrition && matchesGender;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans" id="main-app-portal">
      
      {/* Top Professional Portal Navbar */}
      <nav className="bg-[#1E3A8A] text-white px-4 py-3 sticky top-0 z-40 shadow-md flex items-center justify-between border-b border-[#1E3A8A]">
        <div className="flex items-center gap-2">
          {/* Collapse sidebar handle */}
          <button 
            type="button" 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1 hover:bg-[#1E3A8A]/80 rounded-lg transition-colors focus:outline-none"
            title="Toggle Menu Rail"
          >
            <Layers className="h-5 w-5 text-blue-200" />
          </button>
          
          <div className="flex items-center gap-1.5 ml-1">
            <div className="h-8 w-8 rounded-lg bg-white text-[#1E3A8A] flex items-center justify-center font-heading font-extrabold text-base shadow-inner">
              आ
            </div>
            <div>
              <span className="font-heading font-bold text-sm tracking-tight block">AnganSahayak AI</span>
              <span className="text-[10px] text-[#14B8A6] font-semibold block leading-tight font-sans">National WCD Smart Suite</span>
            </div>
          </div>
        </div>

        {/* Global info metrics */}
        <div className="hidden md:flex items-center gap-4 text-xs bg-black/20 px-4 py-1.5 rounded-full border border-white/10">
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-[#14B8A6]" /> <b>Center:</b> Ramnagar Sector A</span>
          <span className="h-3 w-px bg-white/10"></span>
          <span className="flex items-center gap-1 font-mono"><Clock className="h-3 w-3 text-[#14B8A6]" /> {new Date().toISOString().substring(0,10)} UTC</span>
        </div>

        {/* Setting items, language switch, profile */}
        <div className="flex items-center gap-3">
          
          {/* Urgent Trigger notifications widget */}
          <button 
            onClick={() => setActiveTab('alerts')}
            className="p-2 bg-[#1E3A8A]/60 hover:bg-[#1E3A8A]/80 rounded-xl relative transition-all"
            title="Open Alert Center"
          >
            <Bell className="h-4 w-4" />
            {alerts.filter(a => !a.resolved).length > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#DC2626] rounded-full text-[9px] font-bold text-white flex items-center justify-center animate-bounce">
                {alerts.filter(a => !a.resolved).length}
              </span>
            )}
          </button>

          {/* Quick Multilingual Switch */}
          <div className="bg-black/25 border border-white/10 rounded-xl px-2 py-1 flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-[#14B8A6] shrink-0" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="text-[11px] font-semibold bg-transparent text-white focus:outline-none cursor-pointer p-0.5 font-sans"
            >
              <option value="en" className="text-slate-800">English (EN)</option>
              <option value="hi" className="text-slate-800">हिन्दी (HI)</option>
              <option value="mr" className="text-slate-800 font-sans">मराठी (MR)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 border-l border-white/15 pl-3">
            <div className="text-right hidden sm:block">
              <span className="text-xs font-bold block">Seema Kadam</span>
              <span className="text-[10px] text-[#14B8A6] block font-semibold">Anganwadi Worker ID-9031</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-[#14B8A6] text-[#1E3A8A] flex items-center justify-center font-bold text-xs" title="Worker Sunita">
              SK
            </div>
            <button 
              id="worker-logout-btn"
              onClick={onLogout}
              className="text-xs text-blue-200 hover:text-white font-semibold underline ml-1 font-sans"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Responsive, Collapsible Sidebar Layout */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white border-r border-[#E5E7EB] transition-all duration-200 flex flex-col justify-between shrink-0`}>
          
          <div className="py-4 overflow-y-auto custom-scroll flex-1">
            
            {/* Simple User Card inside sidebar */}
            {!sidebarCollapsed && (
              <div className="px-4 mb-4 pb-4 border-b border-[#E5E7EB]">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">AUTHORIZED GATEWAY</span>
                <span className="text-xs font-bold text-slate-700 block mt-1">{userRole === 'Worker' ? '🚜 Standard Worker S.' : '📐 Cluster Area Supervisor'}</span>
                <span className="text-[10px] bg-[#16A34A]/5 text-[#16A34A] border border-[#16A34A]/10 font-semibold px-2 py-0.5 rounded-full inline-block mt-1">
                  ● State Sync Active
                </span>
              </div>
            )}

            {/* Sidebar navigation list */}
            <div className="space-y-1 px-2">
              {[
                { id: 'dashboard', label: activeDict.dashboard, icon: LayoutGrid, count: null },
                { id: 'children', label: activeDict.children, icon: Users, count: children.length },
                { id: 'nutrition', label: activeDict.nutrition, icon: Activity, count: children.filter(c => c.nutritionStatus !== 'Normal').length },
                { id: 'attendance', label: activeDict.attendance, icon: CheckSquare, count: null },
                { id: 'visits', label: activeDict.visits, icon: Calendar, count: pendingVisitsCount },
                { id: 'vaccinations', label: activeDict.vaccinations, icon: Shield, count: children.flatMap(c => c.vaccinations).filter(v => v.status === 'Overdue').length },
                { id: 'reports', label: activeDict.reports, icon: FileText, count: null },
                { id: 'ai-assistant', label: activeDict.aiAssistant, icon: Sparkles, count: "AI" },
                { id: 'alerts', label: activeDict.alerts, icon: ShieldAlert, count: alerts.filter(a => !a.resolved).length },
                { id: 'analytics', label: activeDict.analytics, icon: BarChart3, count: null },
                { id: 'tokens', label: "Design System & Figma", icon: Layers, count: "Tokens" }
              ].map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all ${
                      isActive 
                        ? 'bg-[#1E3A8A] text-white shadow-md font-sans' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950 font-sans'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#14B8A6]' : 'text-slate-400'}`} />
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </div>
                    {!sidebarCollapsed && item.count !== null && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${isActive ? 'bg-black/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick legal credentials */}
          {!sidebarCollapsed && (
            <div className="p-4 border-t border-slate-100 bg-slate-50 text-[10px] text-slate-400 font-sans leading-relaxed">
              <span>National ICDS Service</span> <br />
              <span>Release Alpha v1.4</span> <br />
              <span>Secured encryption key initialized</span>
            </div>
          )}
        </aside>

        {/* Primary Screen Area viewport */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 custom-scroll space-y-6" id="primary-screen-viewport">
          
          {/* ======================================= */}
          {/* VIEW 1: DASHBOARD STATS OVERVIEW MODULE  */}
          {/* ======================================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in_500">
              
              {/* Profile banner & Welcome message */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">PORTAL SESSION ON-CAMP</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs text-emerald-700 font-semibold uppercase font-sans">Synced with POSHAN Tracker</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                    {activeDict.welcome}!
                  </h1>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xl">
                    Here is the active digital overview for <b>{activeDict.center}</b>. Today, you have <b>{alerts.filter(a => !a.resolved).length} urgent alerts</b> and <b>{pendingVisitsCount} scheduled home assessments</b>.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedNutrition('Severe (SAM)');
                      setActiveTab('children');
                    }}
                    className="p-3 bg-red-50 hover:bg-red-100 text-red-800 text-xs font-bold rounded-xl border border-red-105 transition-all text-center flex items-center justify-center gap-1.5"
                  >
                    🚨 Resolve {samCount} SAM cases
                  </button>
                  <button
                    onClick={() => setShowAddChildModal(true)}
                    className="bg-blue-900 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Plus className="h-4 w-4" /> Register Child
                  </button>
                </div>
              </div>

              {/* Statistics Counters Widget Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs space-y-2 relative overflow-hidden">
                  <div className="absolute right-0 top-0 text-slate-50 opacity-10">
                    <Users className="h-24 w-24" />
                  </div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block font-mono">Children Registered</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold font-heading text-slate-900">{totalChildrenCount}</span>
                    <span className="text-xs text-emerald-600 font-semibold">100% VHSND</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Total active families in section roster.</p>
                </div>

                <div className="bg-emerald-50 border border-emerald-150 p-5 rounded-2xl shadow-xs space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-800 block font-mono">{activeDict.healthy}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold font-heading text-emerald-950">{normalCount}</span>
                    <span className="text-xs text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                      {Math.round((normalCount / totalChildrenCount) * 100)}%
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-700 font-medium">Child growth curve is within the WHO normal limits.</p>
                </div>

                <div className="bg-amber-50 border border-amber-150 p-5 rounded-2xl shadow-xs space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-amber-800 block font-mono">{activeDict.atRiskMAM}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold font-heading text-amber-950">{mamCount}</span>
                    <span className="text-xs text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full font-bold">
                      {Math.round((mamCount / totalChildrenCount) * 100)}%
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-700 font-medium font-sans">Moderate stunting profile. Needs supplemental food.</p>
                </div>

                <div className="bg-red-50 border border-red-150 p-5 rounded-2xl shadow-xs space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-red-800 block font-mono">{activeDict.severeSAM}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold font-heading text-red-950">{samCount}</span>
                    <span className="text-xs text-red-700 bg-red-100 px-2 py-0.5 rounded-full font-bold">
                      {Math.round((samCount / totalChildrenCount) * 100)}%
                    </span>
                  </div>
                  <p className="text-[11px] text-red-700 font-medium">Critical growth wasting stunting. Needs immediate support.</p>
                </div>

              </div>

              {/* Flex Panel: Quick actions & AI Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* AI generated smart insights compiled below */}
                <div className="lg:col-span-12 bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-xl space-y-4">
                  <div className="absolute right-0 top-0 opacity-10">
                    <Sparkles className="h-64 w-64 text-teal-300" />
                  </div>
                  
                  <div className="flex items-center justify-between border-b border-light-navy pb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-xl bg-teal-400 text-slate-900 flex items-center justify-center font-bold">
                        ai
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-base text-teal-300">Section AI Insights & Child Risk Warnings</h3>
                        <p className="text-[10px] text-slate-400 font-mono">AUTOMATIC SECTOR RETRIEVAL PROCESS (UPDATED 2026-06-03)</p>
                      </div>
                    </div>
                    <span className="text-xs bg-slate-800 rounded-full text-slate-350 border border-slate-700 px-3 py-1 font-mono font-bold">MODEL: gemini-3.5-flash-latest</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    
                    <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 space-y-2">
                      <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-bold font-mono tracking-wide">MALNUTRITION ESCALATION</span>
                      <h4 className="font-bold text-slate-100 text-sm">Arjun Sharma (18m, SAM)</h4>
                      <p className="text-slate-300 leading-relaxed">
                        Arjun has dropped a severe -0.9 Kg weight cumulative trajectory over the last 30 days. Recommend routing Take-Home Ration fortified egg flour supplements in priority.
                      </p>
                      <button 
                        onClick={() => {
                          setSelectedChildId('CH-001');
                          setActiveTab('children');
                        }}
                        className="text-teal-400 hover:underline pt-1 text-[11px] font-bold block"
                      >
                        Inspect Arjun Profile & Growth Chart →
                      </button>
                    </div>

                    <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 space-y-2">
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-bold font-mono tracking-wide">VACCINE DEFAULTER LIMITS</span>
                      <h4 className="font-bold text-slate-100 text-sm">Sanya Sheikh (15m, MAM)</h4>
                      <p className="text-slate-300 leading-relaxed">
                        Sanya currently defaults Measles Rubella (MR) primary immunization checklist thresholds. Auto voice SMS notification sent to mother Yasmin.
                      </p>
                      <button 
                        onClick={() => {
                          setSelectedChildId('CH-004');
                          setActiveTab('children');
                        }}
                        className="text-teal-400 hover:underline pt-1 text-[11px] font-bold block"
                      >
                        Track Sanya Vaccinations Schedules →
                      </button>
                    </div>

                    <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50 space-y-2 flex flex-col justify-between">
                      <div>
                        <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold font-mono tracking-wide">SUGGESTION FOR SECTOR WEEKLY</span>
                        <h4 className="font-bold text-slate-100 text-sm">Community Health Theme</h4>
                        <p className="text-slate-300 leading-relaxed">
                          Your center is reporting a slight 8% stunting default. Recommend preparing the <b>Nutritional Drumstick Moringa Leaves Demo</b> for the upcoming VHSND Wednesday gathering.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('ai-assistant')}
                        className="bg-teal-400 text-slate-900 border-none font-bold py-2 rounded-xl text-center shadow-md hover:bg-teal-300 transition-colors mt-2"
                      >
                        Ask AI for low-cost recipes
                      </button>
                    </div>

                  </div>
                </div>

                {/* Left Side: Recent alerts triage */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-slate-900 text-sm">Extreme Action List & Village Alerts</h3>
                      <p className="text-xs text-slate-500">Unresolved stunting escalation logs in Sector A</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('alerts')}
                      className="text-xs text-blue-900 font-bold hover:underline"
                    >
                      View All Alerts ({alerts.filter(a => !a.resolved).length})
                    </button>
                  </div>

                  <div className="space-y-3">
                    {alerts.filter(a => !a.resolved).slice(0, 3).map((al) => (
                      <div key={al.id} className="flex gap-3 justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <div className="flex gap-3 items-start text-xs">
                          <span className={`px-2 py-1.5 rounded-xl font-bold uppercase tracking-widest text-[9px] shrink-0 ${al.priority === 'High' ? 'bg-red-500/10 text-red-700 border border-red-250' : 'bg-amber-500/10 text-amber-800'}`}>
                            {al.priority}
                          </span>
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-800 block text-sm">{al.childName} • {al.type}</span>
                            <p className="text-slate-500 max-w-md">{al.description}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => resolveAlert(al.id)}
                          className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold border border-emerald-150 transition-all shrink-0"
                        >
                          Resolve
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: Quick Action Toolbox */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-heading font-bold text-slate-900 text-sm">Sectral Quick Workflows</h3>
                      <p className="text-xs text-slate-500">Automate recurring daily administrative procedures</p>
                    </div>

                    <div className="space-y-2 text-xs">
                      <button
                        onClick={() => setActiveTab('attendance')}
                        className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-900 border border-slate-150 rounded-xl transition-all font-semibold"
                      >
                        <span>📝 Take Preschool Attendance</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setActiveTab('vaccinations')}
                        className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-900 border border-slate-150 rounded-xl transition-all font-semibold"
                      >
                        <span>💉 Update Immunisation Record</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setActiveTab('reports')}
                        className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-900 border border-slate-150 rounded-xl transition-all font-semibold"
                      >
                        <span>📊 Generate MPR Gov Statement</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-105 rounded-2xl p-4 mt-4 text-xs space-y-1">
                    <span className="font-bold text-blue-950 block">Offline Mode Ready</span>
                    <p className="text-slate-650 leading-relaxed font-sans">
                      All calculations are verified on-device. The client retains state securely when network speeds default.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 2: CHILD DEALS / MANAGEMENT VIEW    */}
          {/* ======================================= */}
          {activeTab === 'children' && (
            <div className="space-y-6 animate-fade-in_500">
              
              {/* Filter Card panel */}
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-heading font-extrabold text-slate-900">Registered Beneficiaries Database</h2>
                    <p className="text-slate-500 text-xs">Maintain household demographics and coordinate nutrition therapies</p>
                  </div>
                  <button
                    onClick={() => setShowAddChildModal(true)}
                    className="w-full sm:w-auto bg-blue-900 hover:bg-blue-800 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Plus className="h-4 w-4" /> {activeDict.addBen}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
                  
                  {/* Search box */}
                  <div className="md:col-span-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder={activeDict.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 pl-10 pr-4 py-2.5 rounded-xl text-xs transition-all focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Village selection */}
                  <div className="dropdown flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                    <span className="text-slate-400 font-bold">Village:</span>
                    <select
                      value={selectedVillage}
                      onChange={(e) => setSelectedVillage(e.target.value)}
                      className="bg-transparent focus:outline-none cursor-pointer flex-1"
                    >
                      {villages.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>

                  {/* Nutrition status selection */}
                  <div className="dropdown flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                    <span className="text-slate-400 font-bold">Nutrition status:</span>
                    <select
                      value={selectedNutrition}
                      onChange={(e) => setSelectedNutrition(e.target.value)}
                      className="bg-transparent focus:outline-none cursor-pointer flex-1"
                    >
                      <option value="All">All Categories</option>
                      <option value="Normal">Normal (Healthy)</option>
                      <option value="Moderate (MAM)">Moderate (MAM)</option>
                      <option value="Severe (SAM)">Severe (SAM)</option>
                    </select>
                  </div>

                  {/* Gender selection */}
                  <div className="dropdown flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                    <span className="text-slate-400 font-bold">Gender:</span>
                    <select
                      value={selectedGender}
                      onChange={(e) => setSelectedGender(e.target.value)}
                      className="bg-transparent focus:outline-none cursor-pointer flex-1"
                    >
                      <option value="All">All Genders</option>
                      <option value="Boy">Boy</option>
                      <option value="Girl">Girl</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Grid Lists / Table Modes toggle */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold font-mono">Found {filteredChildren.length} Beneficiaries Match</span>
                <div className="flex gap-2 bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${viewMode === 'grid' ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    Card Workspace
                  </button>
                  <button 
                    onClick={() => setViewMode('table')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${viewMode === 'table' ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    Government Table
                  </button>
                </div>
              </div>

              {/* VIEW GRID OF BENEFICIARIES CARD */}
              {viewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredChildren.map((item) => (
                    <div 
                      key={item.id} 
                      className={`bg-white border rounded-3xl p-5 shadow-xs hover:shadow-md hover:border-slate-305 transition-all flex flex-col justify-between space-y-4 relative overflow-hidden ${
                        selectedChildId === item.id ? 'ring-2 ring-blue-900 border-transparent shadow-md' : 'border-slate-200'
                      }`}
                    >
                      {/* Visual top status indicator */}
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono tracking-widest text-slate-400">{item.id}</span>
                          <h3 
                            onClick={() => setSelectedChildId(item.id)}
                            className="text-base font-bold text-slate-900 hover:text-blue-900 cursor-pointer hover:underline block font-heading"
                          >
                            {item.name}
                          </h3>
                          <span className="text-xs text-slate-500 font-medium">{item.gender} • {item.ageInMonths} months</span>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          item.nutritionStatus === 'Severe (SAM)' 
                            ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' 
                            : item.nutritionStatus === 'Moderate (MAM)' 
                            ? 'bg-amber-50 text-amber-800 border-amber-200' 
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}>
                          {item.nutritionStatus}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-50 pt-3">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Guardian Name:</span>
                          <span className="font-semibold text-slate-800">{item.guardianName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Cluster Village:</span>
                          <span className="font-semibold text-slate-800 truncate max-w-[130px]">{item.village}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Vaccine Defaulter:</span>
                          <span className="font-mono text-[10px] font-bold text-red-700">
                            {item.vaccinations.filter(v => v.status === 'Overdue' || v.status === 'Missed').length > 0 ? "⚠️ Default List" : "✓ Immunised"}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-50 text-center">
                        <button
                          onClick={() => setSelectedChildId(item.id)}
                          className="py-2 hover:bg-slate-50 text-blue-900 font-bold rounded-xl text-xs bg-slate-50/60 border border-slate-150 transition-all flex items-center justify-center gap-1"
                        >
                          Profile Card
                        </button>
                        <button
                          onClick={() => {
                            setSelectedChildId(item.id);
                            autoAnalyseChildProfile(item);
                          }}
                          className="py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <Sparkles className="h-3 w-3 text-teal-300" /> Diagnose AI
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {filteredChildren.length === 0 && (
                    <div className="col-span-full bg-slate-50 border border-dashed border-slate-250 p-12 rounded-3xl text-center text-slate-400 space-y-3">
                      <Users className="h-12 w-12 mx-auto text-slate-350" />
                      <p className="font-semibold text-sm">No child record found referencing parameters.</p>
                      <button 
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedVillage('All');
                          setSelectedNutrition('All');
                        }}
                        className="text-xs text-blue-900 font-bold underline"
                      >
                        Reset Search Parameters
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* VIEW TABLE OF BENEFICIARIES ROW */}
              {viewMode === 'table' && (
                <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-slate-600 border-collapse">
                      <thead className="bg-slate-50 text-slate-500 font-mono text-[10px] uppercase border-b border-slate-150">
                        <tr>
                          <th className="px-5 py-3">Roster ID</th>
                          <th className="px-5 py-3">Beneficiary Name</th>
                          <th className="px-5 py-3">Age (Months)</th>
                          <th className="px-5 py-3">Village Area</th>
                          <th className="px-5 py-3">Nutrition Status</th>
                          <th className="px-5 py-3">Guardian Name</th>
                          <th className="px-5 py-3">Registered Date</th>
                          <th className="px-5 py-3 text-right">Rapid Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredChildren.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-5 py-3.5 font-mono text-slate-400 font-semibold">{item.id}</td>
                            <td className="px-5 py-3.5 font-bold text-slate-900">{item.name}</td>
                            <td className="px-5 py-3.5 font-medium">{item.ageInMonths}m</td>
                            <td className="px-5 py-3.5">{item.village}</td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                                item.nutritionStatus === 'Severe (SAM)' ? 'bg-red-50 text-red-700' : item.nutritionStatus === 'Moderate (MAM)' ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'
                              }`}>
                                {item.nutritionStatus}
                              </span>
                            </td>
                            <td className="px-5 py-3.5">{item.guardianName}</td>
                            <td className="px-5 py-3.5 text-slate-400 font-mono font-medium">{item.registrationDate}</td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                onClick={() => setSelectedChildId(item.id)}
                                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-900 hover:text-white text-blue-950 font-bold rounded-lg border border-blue-100 transition-all cursor-pointer"
                              >
                                Full Record
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================= */}
              {/* SUB-VIEW: SELECTED CHILD PROFILE DRAWER */}
              {/* ======================================= */}
              {selectedChild && (
                <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-6" id="child-detailed-drawer">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-800 pb-5">
                    <div className="flex gap-4 items-start">
                      <div className="h-14 w-14 rounded-2xl bg-teal-400/20 text-teal-300 flex items-center justify-center font-bold text-lg border border-teal-500/20">
                        {selectedChild.name[0]}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-heading font-extrabold text-slate-100">{selectedChild.name}</h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${
                            selectedChild.nutritionStatus === 'Severe (SAM)' ? 'bg-red-500/20 text-red-300 border-red-500/30' : selectedChild.nutritionStatus === 'Moderate (MAM)' ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          }`}>
                            {selectedChild.nutritionStatus}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">Roster Registry ID: <span className="font-mono text-teal-300">{selectedChild.id}</span> • Registered: {selectedChild.registrationDate}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-stretch sm:self-auto">
                      <button
                        onClick={() => autoAnalyseChildProfile(selectedChild)}
                        className="flex-1 sm:flex-none px-4 py-2.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Sparkles className="h-3.5 w-3.5" /> Diagnose Real-Time AI
                      </button>
                      <button
                        onClick={() => setSelectedChildId(null)}
                        className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs transition-all flex items-center justify-center"
                      >
                        Close Roster
                      </button>
                    </div>
                  </div>

                  {/* Diagnosing Loader state */}
                  {analyzingChildId === selectedChild.id && (
                    <div className="bg-slate-800 border border-teal-500/20 rounded-2xl p-6 text-center space-y-3 animate-pulse">
                      <RefreshCw className="h-8 w-8 mx-auto text-teal-400 animate-spin" />
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-teal-300">Retrieving Sector Indicators...</p>
                        <p className="text-[10px] text-slate-400 font-mono">Running logic models with gemini-3.5-flash standard instruction sets.</p>
                      </div>
                    </div>
                  )}

                  {/* AI Response Diagnostics */}
                  {activeAnalysis && (
                    <div className="bg-gradient-to-r from-blue-950 to-slate-900 border border-teal-400/30 rounded-3xl p-6 space-y-4 shadow-xl">
                      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                        <div className="h-6 w-6 rounded-full bg-teal-400 flex items-center justify-center text-slate-900 font-bold text-[10px]">ai</div>
                        <h4 className="text-sm font-bold text-teal-300">Dynamic Assistant Growth & Recipe Diagnosis Report</h4>
                      </div>
                      <div className="text-slate-200 text-xs leading-relaxed space-y-4 whitespace-pre-wrap custom-scroll font-mono">
                        {activeAnalysis}
                      </div>
                      <button 
                        onClick={() => window.print()}
                        className="text-[10px] text-slate-400 hover:text-white underline font-bold mt-2 inline-flex items-center gap-1"
                      >
                        <Printer className="h-3 w-3" /> Print Clinical Dossier For Parents
                      </button>
                    </div>
                  )}

                  {/* Main Grid: Info, Growth Chart, Vaccines */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs text-slate-300">
                    
                    {/* Column 1: Growth Chart details & Indicators */}
                    <div className="lg:col-span-7 bg-slate-800/50 rounded-2xl p-5 border border-slate-700 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-heading font-bold text-slate-100 text-sm">Growth History Analysis (Weight)</h4>
                        <span className="text-[9px] text-slate-500 font-mono">WHO GROWTH STANDARDS</span>
                      </div>

                      {/* Manual SVG Growth Chart representation */}
                      <div className="h-40 bg-slate-900/60 rounded-xl relative p-4 flex items-end justify-between border border-slate-800">
                        
                        {/* Dynamic Plot Lines representing growth data weights */}
                        <div className="absolute inset-x-4 inset-y-10 border-b border-dashed border-slate-800"></div>
                        <div className="absolute inset-x-4 inset-y-24 border-b border-dashed border-slate-800"></div>
                        
                        {selectedChild.growthHistory.map((gh, idx) => (
                          <div key={gh.date} className="flex flex-col items-center gap-2 z-10">
                            {/* Height limit */}
                            <span className="font-mono text-[9px] font-bold text-teal-300">{gh.weight} Kg</span>
                            {/* Bar representing weight height */}
                            <div 
                              className={`w-6 rounded-t-md transition-all ${
                                gh.status === 'Severe (SAM)' ? 'bg-red-500' : gh.status === 'Moderate (MAM)' ? 'bg-amber-500' : 'bg-emerald-500'
                              }`}
                              style={{ height: `${gh.weight * 7}px` }}
                            ></div>
                            <span className="text-[9px] text-slate-500 font-mono">{gh.date.substring(5)}</span>
                          </div>
                        ))}

                        <div className="absolute left-1 top-1 flex flex-col gap-1 text-[8px] tracking-wide text-slate-500 uppercase font-mono">
                          <span>Normal: 12-16 Kg</span>
                          <span>MAM Range: 8-11 Kg</span>
                          <span>SAM Critical: &lt; 8 Kg</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center bg-slate-900/40 p-3.5 rounded-xl border border-slate-850">
                        <div>
                          <span className="text-slate-400 text-[10px] uppercase block font-mono">Cumulative change (120d)</span>
                          <span className="text-slate-100 font-bold block mt-0.5">
                            Weight Change: <span className="font-mono">{getGrowthPercentages(selectedChild.growthHistory).weightChange} Kgs</span>
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-slate-400 text-[10px] uppercase block font-mono">Preschool enrollment status</span>
                          <span className="text-emerald-400 font-extrabold block mt-0.5">Active Beneficiary</span>
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Roster Immunization Schedule Checklist */}
                    <div className="lg:col-span-5 bg-slate-800/50 rounded-2xl p-5 border border-slate-700 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-heading font-bold text-slate-100 text-sm">Immunisation Calendar Timeline</h4>
                        <span className="text-[10px] text-slate-400 font-mono">MCP CARD STATUS</span>
                      </div>

                      <div className="space-y-2 max-h-56 overflow-y-auto custom-scroll pr-1">
                        {selectedChild.vaccinations.map((v) => (
                          <div key={v.id} className="flex justify-between items-center bg-slate-900/30 p-2.5 rounded-xl border border-slate-800 text-xs">
                            <div className="space-y-0.5">
                              <span className="font-bold text-slate-200 block">{v.name}</span>
                              <span className="text-[10px] text-slate-500 font-mono">Due Date: {v.dueDate}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                                v.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400 animate-pulse'
                              }`}>
                                {v.status}
                              </span>
                              {v.status !== 'Completed' && (
                                <button
                                  onClick={() => triggerSmsReminder(selectedChild.name, v.name)}
                                  className="text-[9px] bg-blue-900 hover:bg-blue-800 text-blue-100 font-bold px-2 py-1 rounded-md transition-colors"
                                >
                                  📨 SMS
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 3: NUTRITION INFORMATION WORKSPACE */}
          {/* ======================================= */}
          {activeTab === 'nutrition' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-2">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">Supplementary Nutrition Programme (SNP) Hub</h2>
                <p className="text-slate-500 text-xs">Track Take-Home Ration (THR) flour distribution logs, Hot Cooked Meals (HCM), and malnutrition parameters</p>
              </div>

              {/* Malnutrition distribution gauges */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs text-center space-y-4">
                  <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block font-mono">Green Zone (Healthy Normal)</span>
                  <div className="h-28 w-28 mx-auto rounded-full bg-emerald-50 border-4 border-emerald-400 flex flex-col justify-center items-center">
                    <span className="text-2xl font-extrabold text-emerald-950 block">{normalCount}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold uppercase">{Math.round((normalCount/totalChildrenCount)*100)}% Normal</span>
                  </div>
                  <p className="text-xs text-slate-500">These children are within ideal height-for-age stunting scales.</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs text-center space-y-4">
                  <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block font-mono">Yellow Zone (Mild MAM Risk)</span>
                  <div className="h-28 w-28 mx-auto rounded-full bg-amber-50 border-4 border-amber-400 flex flex-col justify-center items-center">
                    <span className="text-2xl font-extrabold text-amber-950 block">{mamCount}</span>
                    <span className="text-[10px] text-amber-800 font-semibold uppercase">{Math.round((mamCount/totalChildrenCount)*100)}% MAM</span>
                  </div>
                  <p className="text-xs text-slate-500">Provide weekly Take-Home Ration flour bags. Follow up in 14 days.</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs text-center space-y-4">
                  <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block font-mono">Critical Red Zone (SAM Urgent Alert)</span>
                  <div className="h-28 w-28 mx-auto rounded-full bg-rose-50 border-4 border-red-500 flex flex-col justify-center items-center animate-pulse">
                    <span className="text-2xl font-extrabold text-red-950 block">{samCount}</span>
                    <span className="text-[10px] text-red-700 font-semibold uppercase">{Math.round((samCount/totalChildrenCount)*100)}% SAM</span>
                  </div>
                  <p className="text-xs text-slate-500">Escalate directly to local medical clinic. Setup weekly home checking.</p>
                </div>

              </div>

              {/* Dynamic local Indian recipe logs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-900 text-sm">THR Supplemental Take-Home Food Logistics</h3>
                  <div className="space-y-3 text-xs">
                    {children.map(c => (
                      <div key={c.id} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-850 block text-sm">{c.name} ({c.nutritionStatus})</span>
                          <span className="text-[10px] text-slate-400">Guardian Contact: {c.guardianName} ({c.phone})</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[11px] bg-blue-50 text-blue-900 px-2.5 py-1 rounded-full font-bold inline-block">
                            THR Allocation: 2.5 Kg Flour Bag
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 text-white rounded-3xl p-6 shadow-md space-y-4">
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-5 w-5 text-teal-400" />
                    <h3 className="font-heading font-bold text-teal-300 text-sm">AI Recipe Assistant Recommendations</h3>
                  </div>
                  <p className="text-xs text-slate-300">Formulated low-cost native Indian supplements utilizing standard THR components:</p>

                  <div className="space-y-3 text-xs text-slate-200">
                    <div className="bg-slate-800 p-3 rounded-xl border border-slate-750">
                      <span className="font-bold text-teal-300 block mb-1">Moringa Leaf Rice Porridge</span>
                      <span>High Iron source. Pluck local fresh drumstick leaves, wash and paste into daily standard rice gruel. Recommended for children older than 12m.</span>
                    </div>
                    <div className="bg-slate-800 p-3 rounded-xl border border-slate-750">
                      <span className="font-bold text-teal-300 block mb-1">Finger-Millet Ragi & Jaggery sattu</span>
                      <span>High Calcium density. Cook sprouted ragi dust in lukewarm milk, adding dark jaggery blocks to promote rapid child stamina and bone growth.</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 4: DAILY ATTENDANCE MARKING matrix */}
          {/* ======================================= */}
          {activeTab === 'attendance' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-heading font-extrabold text-slate-900">Pre-School Roster Daily Attendance</h2>
                  <p className="text-slate-500 text-xs">Mark attendance and sync breakfast / egg supplementation statuses instantly</p>
                </div>
                <div className="text-xs bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 font-mono font-bold text-slate-650">
                  SESSION DATE: {new Date().toISOString().substring(0,10)}
                </div>
              </div>

              {/* Roster attendance checking list */}
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-600 border-collapse">
                    <thead className="bg-slate-50 text-slate-500 font-mono text-[10px] uppercase border-b border-slate-150">
                      <tr>
                        <th className="px-5 py-3">Child ID</th>
                        <th className="px-5 py-3">Beneficiary Children Name</th>
                        <th className="px-5 py-3 text-center">Status (Click to Toggle)</th>
                        <th className="px-5 py-3">Nutrition Zone</th>
                        <th className="px-5 py-3">Egg Supplement Log</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {children.map((c) => {
                        const todayStr = new Date().toISOString().split('T')[0];
                        // check if marked active today
                        const isPresent = c.attendance[todayStr] ?? true; // default present
                        
                        return (
                          <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-5 py-3.5 font-mono text-slate-400 font-semibold">{c.id}</td>
                            <td className="px-5 py-3.5 font-bold text-slate-900">{c.name}</td>
                            <td className="px-5 py-3.5 text-center">
                              <div className="flex justify-center items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => markAttendance(c.id, true)}
                                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                                    isPresent ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-400'
                                  }`}
                                >
                                  Present ✓
                                </button>
                                <button
                                  type="button"
                                  onClick={() => markAttendance(c.id, false)}
                                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                                    !isPresent ? 'bg-red-500 text-white shadow-xs' : 'bg-slate-100 text-slate-400'
                                  }`}
                                >
                                  Absent ✗
                                </button>
                              </div>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2 py-0.5 rounded-sm font-bold text-[9px] ${
                                c.nutritionStatus === 'Severe (SAM)' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'
                              }`}>
                                {c.nutritionStatus}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 font-semibold text-slate-500">
                              {isPresent ? "🥚 Breakfast served" : "✗ Roster default"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Attendance confirmation notice */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Roster marks are synced locally. Changes deploy instantly to supervisors.</span>
                <button
                  onClick={() => alert("Attendance successfully submitted to ICDS database!")}
                  className="bg-blue-900 text-white font-bold px-4 py-2 rounded-xl"
                >
                  Confirm Daily Submission
                </button>
              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 5: HOME VISITS PLANNING & TRACKING  */}
          {/* ======================================= */}
          {activeTab === 'visits' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-2">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">Grassroots Home Visits Scheduler</h2>
                <p className="text-slate-500 text-xs">Organise upcoming wellness inspections for severely underweight children or expectant/lactating parents</p>
              </div>

              {/* Dynamic visit planner scheduler form */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-900 text-xs uppercase block font-mono">Create Visit Agenda</h3>
                  
                  <form onSubmit={handleScheduleVisit} className="space-y-4 text-xs">
                    
                    <div className="space-y-1">
                      <label className="font-bold text-slate-500">Target Child Name</label>
                      <select
                        value={visitChildId}
                        onChange={(e) => setVisitChildId(e.target.value)}
                        required
                        className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium focus:bg-white focus:outline-none"
                      >
                        <option value="">Select beneficiary child...</option>
                        {children.map(c => (
                          <option key={c.id} value={c.id}>{c.name} ({c.nutritionStatus})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-500">Scope purpose of health visit</label>
                      <select
                        value={visitPurpose}
                        onChange={(e) => setVisitPurpose(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium focus:bg-white focus:outline-none"
                      >
                        <option value="Severe Malnutrition Assessment">SAM Diagnostic follow up</option>
                        <option value="Overdue Vaccine Motivation">Overdue Vaccine Motivation</option>
                        <option value="Weight follow-up & Ghee supplement">Weight Assessment</option>
                        <option value="Routine Checkup">Routine Baby checkup</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-500">Worker Notes & Counseling instructions</label>
                      <textarea
                        value={visitNotesInput}
                        onChange={(e) => setVisitNotesInput(e.target.value)}
                        placeholder="e.g. Advise mother प्रियंका on exclusive milk feeding regimes."
                        className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium focus:bg-white focus:outline-none h-20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-blue-900 text-white font-bold rounded-xl shadow-md uppercase"
                    >
                      Schedule Agenda
                    </button>
                  </form>
                </div>

                {/* Scheduled home visits grid list */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-900 text-sm">Upcoming Scheduled Visits</h3>
                  
                  <div className="space-y-3">
                    {children.flatMap(c => c.visits.map(v => ({ ...v, childName: c.name, nutrition: c.nutritionStatus }))).map(v => (
                      <div key={v.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 border border-slate-100 p-4 rounded-2xl gap-3 text-xs">
                        <div className="space-y-1">
                          <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-205 px-2 py-0.5 rounded-full inline-block uppercase">DATE: {v.date}</span>
                          <span className="font-bold text-slate-900 block text-sm">{v.childName} • {v.purpose}</span>
                          {v.notes && <p className="text-slate-500 leading-relaxed font-sans italic">&quot;{v.notes}&quot;</p>}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wide border ${
                            v.riskScore === 'High' ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' : 'bg-emerald-50 text-emerald-800'
                          }`}>
                            {v.riskScore} Risk
                          </span>
                          <span className="text-[10px] bg-blue-50 text-blue-900 px-2.5 py-1 font-bold rounded-full">{v.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 6: VACCINATIONS WORKSPACE tracker  */}
          {/* ======================================= */}
          {activeTab === 'vaccinations' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-2">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">National Immunisation Schedule Registry</h2>
                <p className="text-slate-500 text-xs">Complete checks of child birth doses MR booster vaccination records easily</p>
              </div>

              {/* Roster of due child vaccinations */}
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-600 border-collapse">
                    <thead className="bg-slate-50 text-slate-500 font-mono text-[10px] uppercase border-b border-slate-150">
                      <tr>
                        <th className="px-5 py-3">Beneficiary Name</th>
                        <th className="px-5 py-3">Age (Months)</th>
                        <th className="px-5 py-3">Target Vaccine due</th>
                        <th className="px-5 py-3">Target Date Due</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Rapid Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {children.flatMap(c => c.vaccinations.filter(v => v.status !== 'Completed').map(v => ({ ...v, childName: c.name, age: c.ageInMonths }))).map((v) => (
                        <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-5 py-3.5 font-bold text-slate-900">{v.childName}</td>
                          <td className="px-5 py-3.5 font-medium">{v.age}m</td>
                          <td className="px-5 py-3.5 font-semibold text-slate-800">{v.name}</td>
                          <td className="px-5 py-3.5 text-slate-500 font-mono font-medium">{v.dueDate}</td>
                          <td className="px-5 py-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              v.status === 'Overdue' ? 'bg-red-50 text-red-700 animate-pulse' : 'bg-amber-50 text-amber-800'
                            }`}>
                              {v.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              onClick={() => triggerSmsReminder(v.childName, v.name)}
                              className="px-3.5 py-2 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-800 transition-all text-[11px]"
                            >
                              📱 Send Parent Reminder
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 7: REPORT AUTOMATOR & MPR METRIC    */}
          {/* ======================================= */}
          {activeTab === 'reports' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-2">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">National reporting automations center (ICDS Compliant)</h2>
                <p className="text-slate-500 text-xs">Review government templates, auto calculate statistics metrics and secure outputs instantly</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs text-slate-700">
                
                {/* Available templates inside section */}
                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-920 text-sm">Select Target Scheme Template</h3>
                  
                  <div className="space-y-3">
                    {SCHEME_TEMPLATES.map(t => (
                      <div 
                        key={t.id}
                        onClick={() => setSelectedReportTemplate(t.id)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                          selectedReportTemplate === t.id ? 'bg-blue-900 text-white border-transparent' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className={`px-2 py-0.5 rounded-sm font-mono text-[9px] font-bold ${selectedReportTemplate === t.id ? 'bg-blue-955 text-teal-300':'bg-slate-200 text-slate-600'}`}>
                            {t.code}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-sm leading-tight">{t.title}</h4>
                        <p className={`text-[11px] leading-relaxed ${selectedReportTemplate === t.id ? 'text-blue-150':'text-slate-505'}`}>{t.description}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={generateDynamicReport}
                    className="w-full py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl uppercase tracking-wider"
                  >
                    🛠️ Auto compile parameters
                  </button>
                </div>

                {/* Right Area: compiled statements preview */}
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-920 text-sm">Output Preview Sheet</h3>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden min-h-[240px] flex flex-col justify-between">
                    
                    {reportProgress > 0 && reportProgress < 100 && (
                      <div className="p-8 text-center space-y-3 self-center my-auto">
                        <RefreshCw className="h-8 w-8 text-blue-900 animate-spin mx-auto" />
                        <span className="font-bold block text-slate-800 font-mono">Compiling {reportProgress}%...</span>
                      </div>
                    )}

                    {reportProgress === 0 && (
                      <div className="p-8 text-center text-slate-400 font-sans leading-relaxed flex flex-col items-center justify-center my-auto space-y-1.5">
                        <FileText className="h-8 w-8 text-slate-300" />
                        <span className="font-bold text-slate-700">Ready to Compile</span>
                        <p>Select a template and click generate to build pre-filled report arrays conforming to WCD standards.</p>
                      </div>
                    )}

                    {reportGenerated && (
                      <div className="p-6 space-y-4 flex-1">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                          <span className="text-[9px] font-mono uppercase bg-emerald-50 text-teal-700 font-semibold px-2 py-0.5 rounded-full">✓ Verified Compilation ready</span>
                          <span className="text-xs font-bold text-slate-800">{SCHEME_TEMPLATES.find(t => t.id === selectedReportTemplate)?.code}</span>
                        </div>

                        <div className="space-y-3 text-xs bg-slate-50/50 p-4 border border-slate-100 rounded-2xl max-h-56 overflow-y-auto custom-scroll font-mono">
                          <p className="font-bold text-blue-900 uppercase">MONTHLY SECTOR STATS LOGS:</p>
                          <p>• Total active preschool beneficiaries: {totalChildrenCount}</p>
                          <p>• Critical Red Malnutrition zone counters: {samCount}</p>
                          <p>• Mild MAM stunting risk level counters: {mamCount}</p>
                          <p>• Supplementary food delivery index: 100% THR dispatch</p>
                          <p>• Verified overall attendance percentage: 89.2%</p>
                          <p className="border-t border-slate-200 pt-2 font-sans italic text-slate-500">
                            <b>AI Auto Suggestion Summary Draft:</b> &quot;Arjun Sharma stunting risk has been escalated. Action home visit setup on Wed 3rd with supplementary high-protein recipe advisory.&quot;
                          </p>
                        </div>
                      </div>
                    )}

                    {reportGenerated && (
                      <div className="bg-slate-50 px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Format fits NIC standards.</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => alert("PDF exported successfully!")}
                            className="px-3.5 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-bold transition-colors flex items-center gap-1"
                          >
                            <Download className="h-3.5 w-3.5" /> PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="px-3.5 py-2 hover:bg-slate-100 border border-slate-205 text-slate-800 font-bold rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Printer className="h-3.5 w-3.5" /> Print
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 8: ACTIVE CONVERSATIONAL CHAT WORK  */}
          {/* ======================================= */}
          {activeTab === 'ai-assistant' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-202 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-amber-300" /> AnganSahayak WORKSPACE ON-DUTY
                    </span>
                  </div>
                  <h2 className="text-xl font-heading font-extrabold text-slate-900">Multilingual AI Support Workspace</h2>
                  <p className="text-slate-500 text-xs">Formulate localized malnutrition diets and ask legal reporting steps in Hindi, Marathi, and English</p>
                </div>
                <div className="text-xs bg-slate-900 text-teal-300 font-mono font-bold border border-slate-800 px-4 py-2 rounded-xl">
                  MODEL OVERVIEW: gemini-3.5-flash
                </div>
              </div>

              {/* Chat container view */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
                
                {/* Left suggest chips */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-900 text-xs uppercase block tracking-wider font-mono">Suggested AI Queries</h3>
                  <p className="text-slate-500">Quick-tap a prompt card below to feed the assistant contextually:</p>

                  <div className="space-y-2 text-xs">
                    <button
                      onClick={() => triggerAiQuery("What are low cost iron rich recipes for severely underweight children using native foods?")}
                      className="w-full text-left p-3.5 bg-slate-50 hover:bg-blue-50 border border-slate-150 rounded-xl transition-all"
                    >
                      <span className="font-bold text-slate-800 block mb-1">Low-Cost Iron Rich diets 🍏</span>
                      <span className="text-slate-500">Formulate indigenous recipes using local resources.</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerAiQuery("How is stunting assessed according to WHO and how do we record height for children aged 18-24 months?")}
                      className="w-full text-left p-3.5 bg-slate-50 hover:bg-blue-50 border border-slate-150 rounded-xl transition-all"
                    >
                      <span className="font-bold text-slate-800 block mb-1">WHO growth scales assessment 📈</span>
                      <span className="text-slate-500">Review standards for calculating height & stunting.</span>
                    </button>
                    <button
                      onClick={() => triggerAiQuery("What guidelines should I follow when counseling a mother who skipped her child OPV booster dose?")}
                      className="w-full text-left p-3.5 bg-slate-50 hover:bg-blue-50 border border-slate-150 rounded-xl transition-all"
                    >
                      <span className="font-bold text-slate-800 block mb-1">Vaccine Default Counseling 🏡</span>
                      <span className="text-slate-500">Effective methods to address vaccine dropouts.</span>
                    </button>
                  </div>
                </div>

                {/* Right Chat History Panel */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[460px]">
                  
                  {/* Chat bubbles scroll */}
                  <div className="space-y-4 overflow-y-auto custom-scroll pr-1 max-h-[380px] flex-1 pb-4">
                    {aiChatHistory.map((bubble, index) => (
                      <div 
                        key={index}
                        className={`flex gap-3 max-w-[85%] ${bubble.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                      >
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${bubble.role === 'user' ? 'bg-blue-900 text-white' : 'bg-teal-400 text-slate-900'}`}>
                          {bubble.role === 'user' ? 'WK' : 'ai'}
                        </div>
                        <div className={`p-4 rounded-2xl leading-relaxed text-xs leading-loose font-sans ${
                          bubble.role === 'user' 
                            ? 'bg-blue-900 text-white' 
                            : 'bg-slate-50 border border-slate-200 text-slate-850 whitespace-pre-wrap'
                        }`}>
                          {bubble.content}
                        </div>
                      </div>
                    ))}

                    {aiGenerating && (
                      <div className="flex gap-3 max-w-[85%] mr-auto items-center">
                        <div className="h-8 w-8 rounded-full bg-teal-400 flex items-center justify-center text-slate-900 font-bold text-xs shrink-0 animate-pulse">ai</div>
                        <div className="bg-slate-50 border border-slate-210 px-4 py-3 rounded-2xl flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-blue-900 animate-bounce"></span>
                          <span className="h-2 w-2 rounded-full bg-blue-900 animate-bounce delay-75"></span>
                          <span className="h-2 w-2 rounded-full bg-blue-900 animate-bounce delay-150"></span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Input form panel */}
                  <div className="border-t border-slate-150 pt-4 flex gap-2 items-center">
                    
                    {/* Simulated Voice mic clicker */}
                    <button
                      type="button"
                      onClick={simulateVoiceInput}
                      className={`p-3 rounded-xl border transition-all shrink-0 ${
                        voiceSimulating ? 'bg-red-105 border-red-300 text-red-600 animate-pulse' : 'bg-slate-100 hover:bg-slate-150 text-slate-600'
                      }`}
                      title="Microphone Dictation Simulator"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>

                    <input
                      type="text"
                      placeholder="Type query or tap mic to dictate in English/हिन्दी/मराठी..."
                      value={aiMessageInput}
                      onChange={(e) => setAiMessageInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && triggerAiQuery(aiMessageInput)}
                      className="flex-1 bg-slate-50 border border-slate-220 px-4 py-2.5 rounded-xl text-xs transition-all focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-900"
                    />

                    <button
                      onClick={() => triggerAiQuery(aiMessageInput)}
                      className="p-3 bg-blue-900 hover:bg-blue-800 text-teal-300 rounded-xl transition-all shadow-md"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>

                </div>

              </div>
              
            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 9: ALERTS OR TRIAGE MODULE VIEW    */}
          {/* ======================================= */}
          {activeTab === 'alerts' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-1">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">National Health Sector Alerts</h2>
                <p className="text-slate-500 text-xs">Coordinate severe acute malnutrition defaults vaccination drops across sector villagers</p>
              </div>

              {/* Grid of alerts triage cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {alerts.map((al) => (
                  <div key={al.id} className={`bg-white border p-5 rounded-3xl shadow-xs space-y-4 hover:shadow-md transition-all relative overflow-hidden ${al.resolved ? 'opacity-60 border-slate-200' : 'border-slate-300'}`}>
                    
                    <div className="flex justify-between items-start">
                      <span className={`px-2 py-0.5 rounded-sm font-mono text-[9px] font-bold ${
                        al.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-101' : 'bg-amber-50 text-amber-800'
                      }`}>
                        {al.priority} PRIORITY
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{al.date}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-heading font-semibold text-slate-900 text-sm">{al.childName} • {al.type}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed font-sans">{al.description}</p>
                    </div>

                    <div className="border-t border-slate-50 pt-3 flex justify-between items-center text-xs font-semibold">
                      <span className="text-[10px] text-slate-400 font-mono">ID: {al.id}</span>
                      {al.resolved ? (
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">Resolved ✓</span>
                      ) : (
                        <button
                          onClick={() => resolveAlert(al.id)}
                          className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-150 text-emerald-800 rounded-xl transition-all"
                        >
                          Mark Resolved
                        </button>
                      )}
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 10: ANALYTICS VISUALIZER SUITE     */}
          {/* ======================================= */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-1">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">National Health & Development Analytics Suite</h2>
                <p className="text-slate-500 text-xs text-sm">Visualize cluster-wide stunting parameters, vaccination defaulting curves, and overall health status levels</p>
              </div>

              {/* Growth charts and overall distribution stats */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Chart 1: Nutrition standard distribution */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-900 text-sm">Target Malnutrition Sector Levels</h3>
                  
                  <div className="space-y-4">
                    {/* SVG standard progress bars inside charts */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-semibold">
                        <span>Normal (Healthy WHO limits)</span>
                        <span className="font-mono">{normalCount} Children ({Math.round((normalCount/totalChildrenCount)*100)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full transition-all" style={{ width: `${(normalCount/totalChildrenCount)*100}%` }}></div>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-semibold">
                        <span>Moderate Acute Malnutrition (MAM)</span>
                        <span className="font-mono">{mamCount} Children ({Math.round((mamCount/totalChildrenCount)*100)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full transition-all" style={{ width: `${(mamCount/totalChildrenCount)*100}%` }}></div>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-semibold">
                        <span>Severe Acute Malnutrition (SAM)</span>
                        <span className="font-mono">{samCount} Children ({Math.round((samCount/totalChildrenCount)*100)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-red-500 h-full transition-all" style={{ width: `${(samCount/totalChildrenCount)*100}%` }}></div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Chart 2: Village wise child distributions mapping */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-900 text-sm">Village Demographic Distribution Counters</h3>
                  
                  <div className="space-y-3 font-mono text-[11px] text-slate-600">
                    <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                      <span>Ramnagar Sector A:</span>
                      <span className="font-bold text-slate-900">3 Children (1 SAM, 1 MAM)</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                      <span>Sonapur Village Area:</span>
                      <span className="font-bold text-slate-900">2 Children (1 MAM)</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                      <span>Ganesh Nagar Sector 3:</span>
                      <span className="font-bold text-slate-900">1 Child (Normal)</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ======================================= */}
          {/* VIEW 11: DESIGN TOKENS / RADIX FIGMA     */}
          {/* ======================================= */}
          {activeTab === 'tokens' && (
            <div className="space-y-6 animate-fade-in_500">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-1">
                <h2 className="text-xl font-heading font-extrabold text-slate-900">Figma Design Token Variables</h2>
                <p className="text-slate-500 text-xs">System variables mapping exactly to official Government Design Standards for copy-paste deployment of AnganSahayak</p>
              </div>

              {/* Design parameters mapping lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans text-slate-650">
                
                {/* Colors block */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-930 text-sm block">1. Color Palette Tokens</h3>
                  
                  <div className="space-y-3 font-mono">
                    {Object.entries(DESIGN_TOKENS.colors).map(([key, item]) => (
                      <div key={key} className="flex justify-between items-center p-2 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex gap-2 items-center">
                          <span className="h-5 w-5 rounded-md border" style={{ backgroundColor: item.value }}></span>
                          <span className="font-bold text-slate-800">{key.toUpperCase()}:</span>
                        </div>
                        <span className="text-slate-500">{item.value} ({item.comment})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Radius shadows block */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-slate-930 text-sm block">2. Typography Structure Tokens</h3>
                  
                  <div className="space-y-3 font-mono">
                    <div className="p-3 bg-slate-50 rounded-xl leading-relaxed">
                      <b>Display Headings Pairings</b>: &quot;{DESIGN_TOKENS.typography.headingFont}&quot; <br />
                      <b>Main Body Pairings</b>: &quot;{DESIGN_TOKENS.typography.bodyFont}&quot;
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl leading-relaxed space-y-1">
                      <p><b>Sizes:</b></p>
                      <p>• H1 limit: 48px</p>
                      <p>• H2 limit: 36px</p>
                      <p>• H3 limit: 28px</p>
                      <p>• H4 limit: 24px</p>
                      <p>• Body text: 16px</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

        </main>
      </div>

      {/* Roster form add relative child modal */}
      {showAddChildModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in_250">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-6">
            
            <div className="text-center space-y-1.5 border-b border-slate-100 pb-3">
              <h3 className="text-lg font-heading font-extrabold text-slate-900">Add Child Beneficiary</h3>
              <p className="text-slate-500 text-xs">Prequalify for Take-Home supplementary health rations and sync calendars</p>
            </div>

            <form onSubmit={handleAddChild} className="space-y-4 text-xs">
              
              <div className="space-y-1">
                <label className="font-bold text-slate-500">Child Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Patil"
                  required
                  value={newChild.name}
                  onChange={(e) => setNewChild({ ...newChild, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500">Age (Months)</label>
                  <input
                    type="number"
                    min={1}
                    max={72}
                    required
                    value={newChild.ageInMonths}
                    onChange={(e) => setNewChild({ ...newChild, ageInMonths: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl focus:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500">Gender</label>
                  <select
                    value={newChild.gender}
                    onChange={(e) => setNewChild({ ...newChild, gender: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl focus:bg-white"
                  >
                    <option value="Boy">Boy</option>
                    <option value="Girl">Girl</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500">Guardian Name (Mother/Father)</label>
                <input
                  type="text"
                  placeholder="e.g. Vidya Patil"
                  required
                  value={newChild.guardianName}
                  onChange={(e) => setNewChild({ ...newChild, guardianName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500">Center Section</label>
                  <select
                    value={newChild.village}
                    onChange={(e) => setNewChild({ ...newChild, village: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl focus:bg-white"
                  >
                    <option value="Ramnagar Sector A">Ramnagar A</option>
                    <option value="Sonapur Village">Sonapur</option>
                    <option value="Ganesh Nagar Sector 3">Ganesh Nagar</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500">Nutrition Status (WHO)</label>
                  <select
                    value={newChild.nutritionStatus}
                    onChange={(e) => setNewChild({ ...newChild, nutritionStatus: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-250 px-3.5 py-2 rounded-xl focus:bg-white"
                  >
                    <option value="Normal">Normal (Healthy)</option>
                    <option value="Moderate (MAM)">Moderate (MAM)</option>
                    <option value="Severe (SAM)">Severe (SAM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-505">Guardian Mobile Phone (SMS Reminders)</label>
                <input
                  type="text"
                  placeholder="e.g. 9812345678"
                  value={newChild.phone}
                  onChange={(e) => setNewChild({ ...newChild, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2 text-center md:text-left">
                <button
                  type="button"
                  onClick={() => setShowAddChildModal(false)}
                  className="flex-1 py-3 hover:bg-slate-50 text-slate-700 font-bold border rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="submit-register-btn"
                  className="flex-1 py-3 bg-blue-900 text-white font-bold rounded-xl shadow-md uppercase"
                >
                  Register child
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
