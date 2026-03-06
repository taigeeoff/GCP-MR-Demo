import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, Users, Brain, Zap, Home, LayoutGrid, 
  Activity, Fingerprint, Target, Sparkles, 
  TrendingUp, Network, Play, Square, ChevronRight,
  Car, ShieldCheck, Search, CheckCircle2, Server,
  BarChart3, Box, Calendar, Gauge, Fuel, UserPlus, Send,
  Smartphone, Rocket, Cloud, ArrowRight
} from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'source', label: 'Data Source', icon: LayoutGrid },
  { id: 'lead', label: 'Lead Form', icon: UserPlus },
  { id: 'ingestion', label: 'Ingestion', icon: Database },
  { id: 'identity', label: 'Identity', icon: Fingerprint },
  { id: 'intent', label: 'Intent', icon: Brain },
  { id: 'enrichment', label: 'Enrichment', icon: Sparkles },
  { id: 'personalization', label: 'Personalization', icon: Zap },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'architecture', label: 'Architecture', icon: Network },
  { id: 'deploy', label: 'Deploy', icon: Rocket },
];

const CARS = [
  { id: 'c1', name: 'BMW M4 Competition', category: 'Sports', price: '$74,900', year: 2024, mileage: '3,200 mi', fuel: 'Gasoline', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800&h=500' },
  { id: 'c2', name: 'Ford F-150 Raptor', category: 'Truck', price: '$68,500', year: 2024, mileage: '8,100 mi', fuel: 'Gasoline', image: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=800&h=500' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [autoPlay, setAutoPlay] = useState(false);
  const [events, setEvents] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Auto-play logic
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      const currentIndex = TABS.findIndex(t => t.id === activeTab);
      const nextIndex = (currentIndex + 1) % TABS.length;
      setActiveTab(TABS[nextIndex].id);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, activeTab]);

  const emitEvent = (car: any, type: string) => {
    const newEvent = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      type,
      car,
      processed: false
    };
    setEvents(prev => [newEvent, ...prev].slice(0, 50));
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 800);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col selection:bg-[#E0004D] selection:text-white">
      {/* Top Navigation */}
      <header className="bg-[#0a0a0a] border-b border-[#262626] sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 h-20 flex items-center gap-4 overflow-x-auto no-scrollbar">
          
          {/* Auto-Play Toggle */}
          <div className="flex items-center gap-3 bg-[#141414] border border-[#262626] rounded-xl px-4 py-2.5 shrink-0">
            <Play className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-white leading-tight">Auto-<br/>Play</span>
            <button 
              onClick={() => setAutoPlay(!autoPlay)}
              className={`w-12 h-6 rounded-full transition-colors relative ml-2 ${autoPlay ? 'bg-[#E0004D]' : 'bg-[#262626]'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${autoPlay ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>

          {/* Tabs */}
          <nav className="flex items-center gap-2">
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    isActive 
                      ? 'bg-[#E0004D] text-white' 
                      : 'bg-[#141414] text-white border border-[#262626] hover:border-gray-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 lg:p-8 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col h-full"
          >
            {activeTab === 'home' && <HomeTab setActiveTab={setActiveTab} />}
            {activeTab === 'source' && <DataSourceTab cars={CARS} emitEvent={emitEvent} events={events} />}
            {activeTab === 'lead' && <LeadFormTab cars={CARS} />}
            {activeTab === 'ingestion' && <IngestionTab events={events} isProcessing={isProcessing} />}
            {activeTab === 'identity' && <IdentityTab />}
            {activeTab === 'intent' && <IntentTab />}
            {activeTab === 'enrichment' && <EnrichmentTab />}
            {activeTab === 'personalization' && <PersonalizationTab />}
            {activeTab === 'analytics' && <AnalyticsTab />}
            {activeTab === 'architecture' && <ArchitectureTab />}
            {activeTab === 'deploy' && <DeployTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// --- Tab Components ---

function HomeTab({ setActiveTab }: { setActiveTab: (id: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full max-w-5xl mx-auto w-full py-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-3 bg-[#141414] border border-[#262626] px-6 py-3 rounded-full mb-8">
          <Sparkles className="w-5 h-5 text-[#E0004D]" />
          <span className="text-lg font-medium">AutoNation + Google Cloud + Gemini</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          From first-mile event capture<br />to real-time AI activation
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          See how AutoNation uses Google Cloud Pub/Sub, BigQuery, Vector Search, and Gemini to deliver hyper-personalized automotive retail experiences in milliseconds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-12">
        {[
          { icon: Database, title: 'Clean Data', desc: 'Validate, enrich, and transform events in real-time via Pub/Sub.', color: 'text-blue-400' },
          { icon: Users, title: 'Identity Resolution', desc: 'Merge anonymous signals into unified profiles in BigQuery.', color: 'text-[#E0004D]' },
          { icon: Brain, title: 'AI Intent Models', desc: 'Power predictions with Gemini AI and Vector Search.', color: 'text-emerald-400' },
          { icon: Zap, title: 'Real-Time Activation', desc: 'Sub-100ms personalization at scale for every shopper.', color: 'text-[#E0004D]' },
        ].map((item, i) => (
          <div key={i} className="bg-[#141414] border border-[#262626] rounded-2xl p-6 hover:border-[#E0004D]/50 transition-colors">
            <item.icon className={`w-10 h-10 mb-4 ${item.color}`} />
            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <button 
        onClick={() => setActiveTab('source')}
        className="bg-[#E0004D] hover:bg-[#c00040] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2 hover:scale-105"
      >
        Start Demo <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

function DataSourceTab({ cars, emitEvent, events }: { cars: any[], emitEvent: (car: any, type: string) => void, events: any[] }) {
  const [selectedCar, setSelectedCar] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-3">Simulated Car Dealership</h2>
        <p className="text-gray-400 mb-4 text-lg">Every click creates a live event → Watch it flow through the system</p>
        <div className="inline-block border border-[#262626] rounded-full px-4 py-1.5 text-sm text-gray-400 bg-[#141414]">
          Gemini knows what the shopper wants — AutoNation makes it actionable
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cars */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cars.map(car => (
            <div 
              key={car.id} 
              className={`bg-[#141414] border rounded-2xl overflow-hidden transition-all ${selectedCar === car.id ? 'border-[#E0004D]' : 'border-[#262626] hover:border-[#E0004D]/50'}`}
            >
              <div className="aspect-[16/10] bg-[#262626] relative overflow-hidden">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-xl">{car.name}</h4>
                  <span className="bg-[#262626] text-xs px-2.5 py-1 rounded-full font-medium">{car.category}</span>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {car.year}</span>
                  <span className="flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" /> {car.mileage}</span>
                  <span className="flex items-center gap-1.5"><Fuel className="w-3.5 h-3.5" /> {car.fuel}</span>
                </div>

                <div className="text-3xl font-bold text-[#E0004D] mb-6">{car.price}</div>
                
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => { setSelectedCar(car.id); emitEvent(car, 'vehicle_view'); }}
                    className="w-full bg-[#E0004D] hover:bg-[#c00040] text-white py-3 rounded-xl font-medium transition-colors"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => { setSelectedCar(car.id); emitEvent(car, 'schedule_test_drive'); }}
                    className="w-full bg-transparent border border-[#E0004D] hover:bg-[#E0004D]/10 text-[#E0004D] py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Car className="w-4 h-4" /> Schedule Test Drive
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Events Emitted */}
        <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 flex flex-col h-[600px]">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            Events Emitted
          </h3>
          
          <div className="flex-1 bg-[#0a0a0a] border border-[#262626] rounded-xl p-4 overflow-y-auto font-mono text-xs text-emerald-400 space-y-6">
            {events.length > 0 ? (
              events.map((event) => (
                <div key={event.id} className="border-b border-[#262626] pb-6 last:border-0 last:pb-0">
                  <pre>{JSON.stringify({
                    event: event.type,
                    vehicle_id: `vin_${event.car.id === 'c1' ? '8921' : '2830'}`,
                    vehicle_name: event.car.name,
                    vehicle_price: parseInt(event.car.price.replace(/[^0-9]/g, '')),
                    category: event.car.category,
                    year: event.car.year,
                    mileage: event.car.mileage,
                    fuel_type: event.car.fuel,
                    session_id: "sess_775",
                    timestamp: event.timestamp,
                    device: "Chrome-Desktop",
                    geo: "US-CO",
                    browser_embedding: [
                      "0.19", "0.78", "0.86", "0.48", "0.37", "0.78", "0.39", "0.71"
                    ],
                    ai_agent: "Gemini",
                    conversation_id: `conv_${event.id.substring(0, 3)}`
                  }, null, 2)}</pre>
                </div>
              ))
            ) : (
              <div className="text-gray-500 h-full flex items-center justify-center italic">
                Click a vehicle to emit events...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function LeadFormTab({ cars }: { cars: any[] }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [leadEvents, setLeadEvents] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    vehicle: '',
    message: ''
  });

  const emitLeadEvent = (type: string, data?: any) => {
    const newEvent = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      type,
      data: data || {}
    };
    setLeadEvents(prev => [newEvent, ...prev].slice(0, 10));
  };

  const handleSimulate = () => {
    setFormData({
      firstName: 'Sarah',
      lastName: 'Mitchell',
      email: 'sarah@example.com',
      phone: '(303) 555-0147',
      vehicle: cars[1].id,
      message: "I'm interested in financing options, trade-in value..."
    });
    emitLeadEvent('lead_form_start', { form_type: 'quote_request' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    const selectedCar = cars.find(c => c.id === formData.vehicle) || cars[0];
    emitLeadEvent('lead_submitted', {
      form_type: 'quote_request',
      lead_id: `lead_${Math.floor(Math.random() * 100000)}`,
      vehicle_id: `vin_${Math.floor(Math.random() * 10000)}`,
      vehicle_name: selectedCar.name,
      lead_score: "0.77",
      lead_source: "dealership_website",
      has_ai_context: true
    });
  };

  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-3">Lead Capture — Get a Quote</h2>
        <p className="text-gray-400 mb-4 text-lg">Every field interaction creates events → AI scores the lead in real-time</p>
        <div className="inline-block border border-[#262626] rounded-full px-4 py-1.5 text-sm text-gray-400 bg-[#141414]">
          Gemini knows they researched 'sporty AWD coupes' — AutoNation enriches the lead
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Area */}
        <div className="lg:col-span-2 bg-[#141414] border border-[#262626] rounded-2xl p-8">
          {!isSubmitted ? (
            <>
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <UserPlus className="w-6 h-6 text-[#E0004D]" />
                  Request a Quote
                </h3>
                <button 
                  onClick={handleSimulate}
                  className="flex items-center gap-2 text-sm text-[#E0004D] border border-[#E0004D]/30 bg-[#E0004D]/10 px-4 py-2 rounded-lg hover:bg-[#E0004D]/20 transition-colors"
                >
                  <Play className="w-4 h-4" /> Simulate Lead
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.firstName}
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E0004D] transition-colors"
                      placeholder="Sarah"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.lastName}
                      onChange={e => setFormData({...formData, lastName: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E0004D] transition-colors"
                      placeholder="Mitchell"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E0004D] transition-colors"
                      placeholder="sarah@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone *</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E0004D] transition-colors"
                      placeholder="(303) 555-0147"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Vehicle of Interest *</label>
                  <select 
                    required
                    value={formData.vehicle}
                    onChange={e => setFormData({...formData, vehicle: e.target.value})}
                    className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E0004D] transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a vehicle</option>
                    {cars.map(car => (
                      <option key={car.id} value={car.id}>{car.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message (optional)</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E0004D] transition-colors resize-none"
                    placeholder="I'm interested in financing options, trade-in value..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#E0004D] hover:bg-[#c00040] text-white py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Submit Quote Request
                </button>
              </form>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Quote Request Submitted!</h3>
              <p className="text-gray-400 text-lg mb-8">Your lead has been captured and scored by Gemini AI</p>
              
              <div className="flex items-center gap-4">
                <div className="border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-6 py-3 rounded-xl font-medium">
                  Lead Score: High Intent (92%)
                </div>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ firstName: '', lastName: '', email: '', phone: '', vehicle: '', message: '' });
                  }}
                  className="border border-[#E0004D] hover:bg-[#E0004D]/10 text-[#E0004D] px-6 py-3 rounded-xl font-medium transition-colors"
                >
                  Submit Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Lead Events */}
        <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 flex flex-col h-[700px]">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            Lead Events
          </h3>
          
          <div className="flex-1 bg-[#0a0a0a] border border-[#262626] rounded-xl p-4 overflow-y-auto font-mono text-xs text-emerald-400 space-y-4">
            {leadEvents.length > 0 ? (
              leadEvents.map(event => (
                <div key={event.id} className="border-b border-[#262626] pb-4 last:border-0">
                  <pre>{JSON.stringify({
                    event: event.type,
                    ...event.data,
                    session_id: "sess_4210",
                    timestamp: event.timestamp,
                    device: "Chrome-Desktop",
                    geo: "US-CO",
                    browser_embedding: [
                      "0.06", "0.64", "0.25", "0.27", "0.28", "0.43", "0.90", "0.58"
                    ],
                    ai_agent: "Gemini",
                    conversation_id: `conv_${Math.floor(Math.random() * 10000)}`
                  }, null, 2)}</pre>
                </div>
              ))
            ) : (
              <div className="text-gray-500 h-full flex items-center justify-center italic">
                Interact with the form to emit events...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function IngestionTab({ events, isProcessing }: { events: any[], isProcessing: boolean }) {
  const latestEvent = events[0];

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toISOString().split('T')[1].replace('Z', '');
    } catch {
      return "00:00:00.000";
    }
  };

  const timeStr = latestEvent ? formatTime(latestEvent.timestamp) : "00:00:00.000";

  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold mb-3">MetaRouter Ingestion Console</h2>
        <p className="text-gray-400 text-lg mb-6">Real-time vehicle event validation, cleaning, and enrichment</p>
        <div className="inline-block border border-[#262626] rounded-full px-6 py-2 text-sm text-gray-400 bg-[#141414]">
          Only vectorized intent leaves the browser — no raw text, no identifiers
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Processing Pipeline */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 flex flex-col h-[600px]">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${isProcessing ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-emerald-500'}`} />
            Processing Pipeline
          </h3>
          
          <div className="flex-1 font-mono text-sm overflow-y-auto space-y-6 text-emerald-400">
            {latestEvent ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div>{`${timeStr} – Received event: ${latestEvent.type} (${latestEvent.car?.name || 'Vehicle'})`}</div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>{`${timeStr} – Schema validated (v3.2)`}</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>{`${timeStr} – PII scrubbed`}</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>{`${timeStr} – Captured browser embedding (Gemini) vector length 128`}</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>{`${timeStr} – Normalized and attached to event payload`}</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>{`${timeStr} – ID stitched -> usr_4986`}</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>{`${timeStr} – Forwarded to Gemini AI`}</motion.div>
              </motion.div>
            ) : (
              <div className="text-gray-600 italic">Waiting for events... Go to Data Source or Lead Form tab to emit events.</div>
            )}
          </div>
        </div>

        {/* Cleaned Output */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 flex flex-col h-[600px]">
          <h3 className="text-xl font-bold mb-8">Cleaned Event Output</h3>
          <div className="flex-1 bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 overflow-y-auto font-mono text-sm text-blue-400">
            {latestEvent ? (
              <pre>{JSON.stringify({
                event: latestEvent.type,
                user_id: "usr_739",
                metarouter_id: "mr_7ztu7c2hk7m",
                metarouter_cross_domain_id: "mrcd_vq23fjb5p29",
                walled_garden_id: "wg_j3140zxetr",
                real_id: "real_uyfxg0qqzu",
                third_party_attributes: {
                  campaign_source: "google_ads",
                  device_type: "desktop",
                  geo_location: "US-CA"
                },
                session_id: "sess_4209",
                product_id: latestEvent.car?.id || "sku_420",
                browser_embedding: [
                  "0.96", "0.11", "0.40", "0.63", "0.18", "0.26", "0.18", "0.14"
                ],
                ai_agent: "Gemini",
                ai_platform: "Gemini AI",
                gemini_enrichment_status: "processed",
                consent: true,
                schema_version: "v3.2",
                clean_timestamp: latestEvent.timestamp
              }, null, 2)}</pre>
            ) : (
              <div className="text-gray-600 italic">No payload available.</div>
            )}
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#0a0a0a] border border-emerald-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-emerald-400 mb-4 font-medium">
            <CheckCircle2 className="w-5 h-5" /> Schema Valid
          </div>
          <div className="text-4xl font-bold">100%</div>
        </div>
        <div className="bg-[#0a0a0a] border border-blue-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-blue-400 mb-4 font-medium">
            <ShieldCheck className="w-5 h-5" /> PII Removed
          </div>
          <div className="text-4xl font-bold">100%</div>
        </div>
        <div className="bg-[#0a0a0a] border border-[#E0004D]/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-[#E0004D] mb-4 font-medium">
            <Network className="w-5 h-5" /> ID Stitched
          </div>
          <div className="text-4xl font-bold">89%</div>
        </div>
        <div className="bg-[#0a0a0a] border border-yellow-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-yellow-400 mb-4 font-medium">
            <Activity className="w-5 h-5" /> Avg Latency
          </div>
          <div className="text-4xl font-bold">8ms</div>
        </div>
      </div>
    </div>
  );
}

function IdentityTab() {
  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Identity</h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          This is where MetaRouter connects the dots between different shopper touchpoints. When someone browses your dealership site, schedules a test drive, or switches devices, they leave different "breadcrumbs" (anonymous IDs, user IDs, device fingerprints). Identity Resolution merges all these signals into one unified shopper profile. The graph shows how multiple anonymous sessions get linked together when we discover they're the same car buyer — crucial for accurate lead scoring and attribution!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-center mb-8">
        {/* Anonymous Signals */}
        <div className="space-y-4">
          {/* Card 1 */}
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-5 text-sm">
            <div className="flex justify-between mb-4">
              <span className="text-gray-400">Walled Garden:</span> 
              <span className="text-yellow-500 font-mono">fb_user_445</span>
            </div>
            <div className="mb-4">
              <span className="text-gray-400 block mb-2 text-xs">3P Attributes:</span>
              <div className="flex gap-4 font-mono text-xs text-white">
                <span>platform: iOS</span>
                <span>app_version: 2.1.3</span>
              </div>
            </div>
            <div className="pt-4 border-t border-[#262626] flex justify-between text-xs">
              <span className="text-gray-400">Embedding Similarity:</span> 
              <span className="text-gray-400">94%</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-5 text-sm">
            <div className="flex justify-between mb-2"><span className="text-gray-400">Anon ID:</span> <span className="font-bold">b44y</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">Device:</span> <span className="font-bold">Chrome Desktop</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">Email:</span> <span className="font-bold">e6b2...</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">MetaRouter ID:</span> <span className="text-[#E0004D] font-mono">mr_8x3k9</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">Cross Domain:</span> <span className="text-blue-400 font-mono">mrcd_7p2n</span></div>
            <div className="flex justify-between mb-4"><span className="text-gray-400">Real ID:</span> <span className="text-emerald-500 font-mono">real_id_user@example.com</span></div>
            <div className="mb-4">
              <span className="text-gray-400 block mb-2 text-xs">3P Attributes:</span>
              <div className="flex gap-4 font-mono text-xs text-white">
                <span>browser: Chrome</span>
                <span>geo: US-CO</span>
              </div>
            </div>
            <div className="pt-4 border-t border-[#262626] flex justify-between text-xs">
              <span className="text-gray-400">Embedding Similarity:</span> 
              <span className="text-gray-400">89%</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-5 text-sm">
            <div className="flex justify-between mb-2"><span className="text-gray-400">Anon ID:</span> <span className="font-bold">c12z</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">Device:</span> <span className="font-bold">Safari iPad</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">Email:</span> <span className="font-bold">—</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-400">MetaRouter ID:</span> <span className="text-[#E0004D] font-mono">mr_8x3k9</span></div>
            <div className="flex justify-between mb-4"><span className="text-gray-400">Walled Garden:</span> <span className="text-yellow-500 font-mono">goog_ads_228</span></div>
            <div className="mb-4">
              <span className="text-gray-400 block mb-2 text-xs">3P Attributes:</span>
              <div className="flex gap-4 font-mono text-xs text-white">
                <span>os: iPadOS</span>
                <span>screen_size: 12.9</span>
              </div>
            </div>
            <div className="pt-4 border-t border-[#262626] flex justify-between text-xs">
              <span className="text-gray-400">Embedding Similarity:</span> 
              <span className="text-gray-400">92%</span>
            </div>
          </div>
        </div>

        {/* Merge Animation */}
        <div className="flex flex-col items-center justify-center text-gray-400 px-8">
          <div className="w-16 h-16 mb-4 text-[#E0004D] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </div>
          <div className="text-sm text-center">
            Merging identifiers + embeddings
          </div>
        </div>

        {/* Unified Profile */}
        <div className="bg-[#1a201d] border border-emerald-500/20 rounded-2xl p-6 h-full flex flex-col">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-500" /> Unified Profile
          </h3>
          
          <div className="mb-8">
            <div className="text-sm text-gray-400 mb-2">Unified ID</div>
            <div className="text-4xl font-mono font-bold text-emerald-500">usr_2637</div>
          </div>

          <div className="mb-8">
            <div className="text-sm text-gray-400 mb-4">Merged Signals</div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm font-medium"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> 3 devices linked</div>
              <div className="flex items-center gap-3 text-sm font-medium"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Cross-domain tracking</div>
              <div className="flex items-center gap-3 text-sm font-medium"><div className="w-2 h-2 rounded-full bg-[#E0004D]"></div> Privacy-safe vectors</div>
              <div className="flex items-center gap-3 text-sm font-medium"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Walled garden bridges</div>
            </div>
          </div>

          <div className="mt-auto">
            <div className="text-sm text-gray-400 mb-4">ID Types Resolved</div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-[#0a0a0a] border border-[#262626] rounded-md text-xs font-medium">MetaRouter ID</span>
              <span className="px-3 py-1.5 bg-[#0a0a0a] border border-[#262626] rounded-md text-xs font-medium">Cross-Domain</span>
              <span className="px-3 py-1.5 bg-[#0a0a0a] border border-[#262626] rounded-md text-xs font-medium">Walled Garden</span>
              <span className="px-3 py-1.5 bg-[#0a0a0a] border border-[#262626] rounded-md text-xs font-medium">Real ID</span>
              <span className="px-3 py-1.5 bg-[#0a0a0a] border border-[#262626] rounded-md text-xs font-medium">3P Attributes</span>
              <span className="px-3 py-1.5 bg-[#0a0a0a] border border-[#262626] rounded-md text-xs font-medium">Embeddings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0a0a0a] border border-[#E0004D]/30 rounded-2xl p-6">
          <div className="text-gray-400 mb-2 text-sm">Session Linkage</div>
          <div className="text-4xl font-bold">91%</div>
        </div>
        <div className="bg-[#0a0a0a] border border-blue-500/30 rounded-2xl p-6">
          <div className="text-gray-400 mb-2 text-sm">Anonymous→Known</div>
          <div className="text-4xl font-bold">82%</div>
        </div>
        <div className="bg-[#0a0a0a] border border-emerald-500/30 rounded-2xl p-6">
          <div className="text-gray-400 mb-2 text-sm">Match Confidence</div>
          <div className="text-4xl font-bold">94%</div>
        </div>
      </div>
    </div>
  );
}

function IntentTab() {
  const [inferenceState, setInferenceState] = useState<'idle' | 'loading' | 'complete'>('idle');

  const handleRunInference = () => {
    setInferenceState('loading');
    setTimeout(() => {
      setInferenceState('complete');
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Gemini AI Intent Model</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          This is where the magic happens! Google's Gemini AI takes all the event data (what vehicles shoppers viewed, test drives they scheduled, their AI conversation context) and processes it through machine learning models to predict what they'll want next. The <span className="text-[#E0004D] font-medium">"embedding vector"</span> converts shopper behavior into numbers that AI can understand. The result? Hyper-personalized vehicle recommendations and next-best actions delivered in real-time!
        </p>
        <div className="inline-block border border-[#4a3f2c] rounded-full px-6 py-2 text-sm text-[#d4b37f] bg-[#1a1610]">
          Real-time intent inference using GRU models on Gemini AI
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[600px]">
        {/* Input */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <Brain className="w-6 h-6 text-[#E0004D]" /> Event Stream Input
            </h3>
            <button 
              onClick={handleRunInference}
              disabled={inferenceState === 'loading'}
              className="bg-[#E0004D] hover:bg-[#c00040] disabled:bg-[#E0004D]/50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              {inferenceState === 'loading' ? (
                <>Running... <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></>
              ) : (
                <>Run Inference <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></>
              )}
            </button>
          </div>
          
          <div className="flex-1 bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 overflow-y-auto font-mono text-sm text-gray-300">
            <div className="text-blue-400 mb-4">POST /gemini-ai/intent_model/predict</div>
            <pre>{`{
  "user_id": "usr_5336",
  "events": [
    "lead_form_start:/vin_9902",
    "lead_submitted:/vin_9902"
  ],
  "browser_embedding": [
    "0.47",
    "0.13",
    "0.68",
    "0.19",
    "0.17",
    "0.80",
    "0.29",
    "0.97"
  ]
}`}</pre>
          </div>
          
          <div className="mt-6 space-y-3 font-mono text-sm text-gray-300">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div> 
              <span className="text-gray-500">Model:</span> gru_intent_v2.1
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div> 
              <span className="text-gray-500">Endpoint:</span> us-central1
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 flex flex-col">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Zap className="w-6 h-6 text-blue-400" /> Inference Response
          </h3>
          
          {inferenceState === 'idle' && (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
              <Zap className="w-16 h-16 mb-4 text-[#262626]" />
              <div className="text-lg">Run inference to see predictions</div>
            </div>
          )}

          {inferenceState === 'loading' && (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
              <svg className="animate-spin w-16 h-16 mb-4 text-[#E0004D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              <div className="text-lg animate-pulse text-[#E0004D]">Processing with Gemini AI...</div>
            </div>
          )}

          {inferenceState === 'complete' && (
            <div className="flex-1 flex flex-col gap-6 animate-in fade-in duration-500">
              <div className="flex-1 bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 overflow-y-auto font-mono text-sm text-emerald-300">
                <pre>{`{
  "intent": "high_purchase_intent_suv",
  "confidence": 0.94,
  "fused_intent_vector": [
    0.88, 0.92, 0.45, 0.91,
    0.55, 0.89, 0.32, 0.96
  ],
  "latency_ms": 84
}`}</pre>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#141414] border border-emerald-500/30 rounded-xl p-4">
                  <div className="text-xs text-gray-500 mb-1">Predicted Intent</div>
                  <div className="text-lg font-bold text-emerald-400">High Purchase Intent</div>
                </div>
                <div className="bg-[#141414] border border-[#262626] rounded-xl p-4">
                  <div className="text-xs text-gray-500 mb-1">Confidence Score</div>
                  <div className="text-lg font-bold">94.0%</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EnrichmentTab() {
  const [enrichState, setEnrichState] = useState<'idle' | 'enriching' | 'complete'>('idle');

  const handleEnrich = () => {
    if (enrichState !== 'idle') return;
    setEnrichState('enriching');
    setTimeout(() => {
      setEnrichState('complete');
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Gemini Content Enrichment</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          Raw vehicle listing data isn't always complete. Content Enrichment automatically fills in the gaps — adding detailed specs, performance data, buyer personas, and AI-predicted shopper intent. This enriched data powers better vehicle matching, smarter lead scoring, and more accurate personalization for car shoppers!
        </p>
        <p className="text-gray-500 text-sm">Gemini content embeddings are projected into the same latent space as shopper embeddings —<br/>enabling direct similarity scoring</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 flex-1 min-h-[600px]">
        {/* Left Column - Vehicles */}
        <div className="space-y-6">
          {/* Vehicle 1 */}
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold mb-2">2024 BMW M4 Competition</h3>
                {enrichState === 'complete' ? (
                  <div className="flex items-center gap-2 text-emerald-500 text-sm animate-in fade-in">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                    Complete
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    Pending Enrichment
                  </div>
                )}
              </div>
              <button 
                onClick={handleEnrich}
                disabled={enrichState !== 'idle'}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  enrichState === 'complete' 
                    ? 'bg-[#E0004D]/20 text-[#E0004D] cursor-default' 
                    : 'bg-[#E0004D] hover:bg-[#c00040] text-white'
                }`}
              >
                {enrichState === 'idle' && 'Enrich Listing'}
                {enrichState === 'enriching' && (
                  <>Enriching... <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></>
                )}
                {enrichState === 'complete' && 'Complete'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-xs text-gray-500 mb-2">Before</div>
                <div className="bg-[#141414] border border-[#262626] rounded-xl p-4 text-sm text-gray-300 min-h-[80px]">
                  Sports coupe
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-2">After</div>
                <div className="bg-[#141414] border border-emerald-500/30 rounded-xl p-4 text-sm text-gray-300 min-h-[80px] relative overflow-hidden">
                  {enrichState === 'idle' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#141414] text-gray-600">
                      Awaiting Gemini AI...
                    </div>
                  )}
                  {enrichState === 'enriching' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#141414] text-[#E0004D]">
                      <svg className="animate-spin w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Generating specs...
                    </div>
                  )}
                  {enrichState === 'complete' && (
                    <div className="animate-in fade-in duration-500">
                      Twin-turbo 3.0L inline-6, 503 HP, carbon fiber roof, M xDrive AWD — ideal for performance enthusiasts seeking daily-drivable thrills
                    </div>
                  )}
                </div>
              </div>
            </div>

            {enrichState === 'complete' && (
              <div className="animate-in fade-in duration-500">
                <div className="text-xs text-gray-500 mb-2">Embedding (128-D, aligned with browser vector space)</div>
                <div className="bg-[#141414] border border-[#262626] rounded-xl p-4 font-mono text-xs text-blue-400">
                  [0.405, 0.838, 0.520, 0.247, 0.564, 0.772, 0.385, 0.992...]
                </div>
              </div>
            )}
          </div>

          {/* Vehicle 2 */}
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold mb-2">2024 Ford F-150 Raptor</h3>
                {enrichState === 'complete' ? (
                  <div className="flex items-center gap-2 text-emerald-500 text-sm animate-in fade-in">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                    Complete
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    Pending Enrichment
                  </div>
                )}
              </div>
              <button 
                onClick={handleEnrich}
                disabled={enrichState !== 'idle'}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  enrichState === 'complete' 
                    ? 'bg-[#E0004D]/20 text-[#E0004D] cursor-default' 
                    : 'bg-[#E0004D] hover:bg-[#c00040] text-white'
                }`}
              >
                {enrichState === 'idle' && 'Enrich Listing'}
                {enrichState === 'enriching' && (
                  <>Enriching... <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></>
                )}
                {enrichState === 'complete' && 'Complete'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-xs text-gray-500 mb-2">Before</div>
                <div className="bg-[#141414] border border-[#262626] rounded-xl p-4 text-sm text-gray-300 min-h-[80px]">
                  Full-size pickup truck
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-2">After</div>
                <div className="bg-[#141414] border border-emerald-500/30 rounded-xl p-4 text-sm text-gray-300 min-h-[80px] relative overflow-hidden">
                  {enrichState === 'idle' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#141414] text-gray-600">
                      Awaiting Gemini AI...
                    </div>
                  )}
                  {enrichState === 'enriching' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#141414] text-[#E0004D]">
                      <svg className="animate-spin w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Generating specs...
                    </div>
                  )}
                  {enrichState === 'complete' && (
                    <div className="animate-in fade-in duration-500">
                      3.5L EcoBoost V6 with 450 HP, FOX Live Valve shocks, terrain management system — built for off-road dominance
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Log */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 flex flex-col">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${enrichState === 'enriching' ? 'bg-emerald-500 animate-pulse' : enrichState === 'complete' ? 'bg-emerald-500' : 'bg-gray-600'}`}></div> Enrichment Log
          </h3>
          
          <div className="flex-1 space-y-3 font-mono text-xs">
            {enrichState === 'idle' && (
              <div className="text-gray-600 text-center mt-10">Waiting for enrichment trigger...</div>
            )}
            
            {enrichState !== 'idle' && (
              <div className="animate-in fade-in duration-500 space-y-3">
                <div className="border border-[#262626] rounded p-3 text-emerald-500">
                  01:12:51.899 — New Vehicle: "2024 Tesla Model Y"
                </div>
                <div className="border border-[#262626] rounded p-3 text-emerald-500">
                  01:12:51.899 — Gemini enriching listing...
                </div>
                <div className="border border-[#262626] rounded p-3 text-emerald-500">
                  01:12:51.899 — Metadata + embedding stored
                </div>
                
                {enrichState === 'complete' && (
                  <div className="animate-in fade-in duration-500 space-y-3">
                    <div className="border border-[#262626] rounded p-3 text-emerald-500">
                      01:12:42.382 — New Vehicle: "2024 Ford F-150 Raptor"
                    </div>
                    <div className="border border-[#262626] rounded p-3 text-emerald-500">
                      01:12:42.382 — Gemini enriching listing...
                    </div>
                    <div className="border border-[#262626] rounded p-3 text-emerald-500">
                      01:12:42.382 — Metadata + embedding stored
                    </div>
                    <div className="border border-[#262626] rounded p-3 text-emerald-500">
                      01:12:36.032 — New Vehicle: "2024 BMW M4 Competition"
                    </div>
                    <div className="border border-[#262626] rounded p-3 text-emerald-500">
                      01:12:36.032 — Gemini enriching listing...
                    </div>
                    <div className="border border-[#262626] rounded p-3 text-emerald-500">
                      01:12:36.032 — Metadata + embedding stored
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PersonalizationTab() {
  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Real-Time Personalization</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          Hyper-personalized results powered by Google Cloud Vector Search & Gemini.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#E0004D]" /> Predicted Next Best Items
          </h3>
          
          {[
            { rank: 1, name: '2024 Toyota RAV4 Hybrid XSE', score: 96, reason: 'High intent match based on calculator usage' },
            { rank: 2, name: '2024 Honda CR-V Hybrid Sport', score: 89, reason: 'Similar browsing pattern to RAV4' },
            { rank: 3, name: 'Extended Warranty Package', score: 78, reason: 'Complementary item for high-intent buyers' },
          ].map((item) => (
            <div key={item.rank} className="bg-[#141414] border border-[#262626] rounded-xl p-5 relative overflow-hidden">
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#E0004D] font-bold text-xl">#{item.rank}</span>
                    <h4 className="font-bold text-lg">{item.name}</h4>
                  </div>
                  <p className="text-sm text-gray-400">{item.reason}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 mb-1">Match Score</div>
                  <div className="text-2xl font-bold text-emerald-400">{item.score}%</div>
                </div>
              </div>
              {/* Progress bar background */}
              <div className="h-1.5 w-full bg-[#262626] rounded-full overflow-hidden relative z-10">
                <div 
                  className="h-full bg-gradient-to-r from-[#E0004D] to-[#E0004D] rounded-full" 
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Vector Search Query */}
        <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 flex flex-col h-fit">
          <h3 className="text-lg font-bold mb-4">Vector Search Query</h3>
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-xl p-4 font-mono text-xs text-blue-300 mb-6">
            <div className="text-blue-500 mb-2">POST /vector_search/query</div>
            <pre>{`{
  "user_vector": [
    0.88, 0.92, 0.45,
    0.91, 0.55, 0.89
  ],
  "space": "auto_embeddings",
  "k": 3,
  "filters": {
    "inventory": "in_stock",
    "location": "near_user"
  }
}`}</pre>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> <span className="text-gray-400">Status:</span> Active</div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> <span className="text-gray-400">Index:</span> inventory_vectors_v2</div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#E0004D]"></div> <span className="text-gray-400">Latency:</span> 42ms</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsTab() {
  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Analytics & Insights</h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          This dashboard visualizes all the data flowing through the system in real-time. The top metrics show key performance indicators like total events processed, active shoppers, and leads generated. The charts track trends over time — vehicle page views, test drive requests, and lead-to-sale conversion funnels. This is stored in <span className="text-blue-400 font-medium">BigQuery</span> and powers dealership intelligence, helping sales teams understand what's working and optimize their strategies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* ROAS */}
        <div className="bg-[#0a140f] border border-emerald-500/20 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="text-emerald-500">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-gray-400 text-sm mb-2">ROAS</div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-bold text-white">3.9<span className="text-2xl text-gray-400">x</span></span>
            <span className="text-emerald-500 font-medium text-sm">+26%</span>
          </div>
          <div className="text-xs text-gray-500">Before: 3.1x</div>
        </div>

        {/* Latency */}
        <div className="bg-[#100a14] border border-[#E0004D]/20 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="text-[#E0004D]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-gray-400 text-sm mb-2">Latency</div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-bold text-white">120<span className="text-2xl text-gray-400">ms</span></span>
            <span className="text-emerald-500 font-medium text-sm">+73%</span>
          </div>
          <div className="text-xs text-gray-500">Before: 450ms</div>
        </div>

        {/* Anon->Known */}
        <div className="bg-[#14100a] border border-yellow-500/20 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="text-yellow-500">
              <Zap className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-gray-400 text-sm mb-2">Anon→Known</div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-bold text-white">82<span className="text-2xl text-gray-400">%</span></span>
            <span className="text-emerald-500 font-medium text-sm">+86%</span>
          </div>
          <div className="text-xs text-gray-500">Before: 44%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6 flex-1">
        {/* Infrastructure Performance */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-8 flex flex-col">
          <h3 className="text-2xl font-bold mb-10">Infrastructure Performance</h3>
          
          <div className="space-y-10 flex-1">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-lg">Event Processing Rate</span>
                <span className="font-bold text-xl">15.2K/sec</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-lg">Data Quality Score</span>
                <span className="font-bold text-xl">97.8%</span>
              </div>
              <div className="h-2.5 w-full bg-[#262626] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 w-[97.8%] rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-lg">Identity Resolution</span>
                <span className="font-bold text-xl">89%</span>
              </div>
              <div className="h-2.5 w-full bg-[#262626] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#E0004D] to-blue-500 w-[89%] rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-lg">AI Model Accuracy</span>
                <span className="font-bold text-xl">94.2%</span>
              </div>
              <div className="h-2.5 w-full bg-[#262626] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 w-[94.2%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Business Impact */}
        <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-8 flex flex-col">
          <h3 className="text-2xl font-bold mb-8">Business Impact</h3>
          
          <div className="space-y-4 flex-1">
            {/* Lead-to-Sale Lift */}
            <div className="bg-[#0a140f] border border-emerald-500/20 rounded-xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-bold text-lg">Lead-to-Sale Lift</div>
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-4xl font-bold text-emerald-500 mb-2">+26%</div>
              <div className="text-gray-500 text-sm">vs. previous quarter</div>
            </div>

            {/* Test Drive Conversion */}
            <div className="bg-[#0a0f14] border border-blue-500/20 rounded-xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-bold text-lg">Test Drive Conversion</div>
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-4xl font-bold text-blue-500 mb-2">+18%</div>
              <div className="text-gray-500 text-sm">from personalization</div>
            </div>

            {/* Shopper LTV */}
            <div className="bg-[#100a14] border border-[#E0004D]/20 rounded-xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-bold text-lg">Shopper LTV</div>
                <TrendingUp className="w-5 h-5 text-[#E0004D]" />
              </div>
              <div className="text-4xl font-bold text-[#E0004D] mb-2">+31%</div>
              <div className="text-gray-500 text-sm">with AI recommendations</div>
            </div>

            {/* Cost Efficiency */}
            <div className="bg-[#14100a] border border-yellow-500/20 rounded-xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-bold text-lg">Cost Efficiency</div>
                <TrendingUp className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="text-4xl font-bold text-yellow-500 mb-2">-42%</div>
              <div className="text-gray-500 text-sm">in ad spend waste</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArchitectureTab() {
  const nodes = [
    { icon: Smartphone, title: 'Browser (Gemini/ChatGPT)', desc: 'Encodes local AI context as 128-D vector', stat1: 'Events: 2.4K/min', stat2: 'Latency: < 5ms', iconBg: 'bg-[#E0004D]/20', iconColor: 'text-[#E0004D]' },
    { icon: Database, title: 'MetaRouter Edge SDK', desc: 'Performs normalization and ID merge before stream', stat1: 'Events: 1.5K/s', stat2: 'Latency: 8ms', iconBg: 'bg-blue-500/20', iconColor: 'text-blue-400' },
    { icon: Zap, title: 'Pub/Sub', desc: 'Real-time event streaming at scale', stat1: 'Throughput: 10K/s', stat2: 'Success: 99.9%', iconBg: 'bg-blue-500/20', iconColor: 'text-blue-400' },
    { icon: Brain, title: 'Gemini AI', desc: 'Consumes fused embeddings for adaptive personalization', stat1: 'Incoming: 1.5K events', stat2: 'Latency: 97ms', stat3: 'Success: 99.7%', iconBg: 'bg-blue-500/20', iconColor: 'text-blue-400' },
    { icon: BarChart3, title: 'BigQuery', desc: 'Data warehouse for analytics and ML training', stat1: 'Storage: 2.1TB', stat2: 'Queries: 450/day', iconBg: 'bg-emerald-500/20', iconColor: 'text-emerald-400' },
    { icon: Zap, title: 'Activation', desc: 'Real-time personalization endpoints', stat1: 'Response: < 100ms', stat2: 'Uptime: 99.95%', iconBg: 'bg-yellow-500/20', iconColor: 'text-yellow-400' },
  ];

  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">System Architecture</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          This is the technical blueprint showing how everything connects. Data flows from left to right: starting in the browser (capturing what car shoppers do and what they ask AI), through the <span className="text-[#E0004D] font-medium">MetaRouter SDK</span> (cleaning and organizing the data), into <span className="text-blue-400 font-medium">Google Cloud</span> services (Pub/Sub for real-time streaming, Gemini AI for predictions, BigQuery for storage), and finally to Activation (delivering personalized vehicle experiences). Each box shows performance metrics like how fast it processes events and how reliable it is. Think of it as a map of your dealership data journey!
        </p>
        <p className="text-gray-500 text-sm">End-to-end data flow from browser to activation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 content-start">
        {nodes.map((node, i) => (
          <div key={i} className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 relative group hover:border-gray-500 transition-colors">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-xl ${node.iconBg} flex items-center justify-center ${node.iconColor}`}>
                <node.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">{node.title}</h3>
            </div>
            <p className="text-sm text-gray-400 mb-8 h-10">{node.desc}</p>
            
            <div className="space-y-3 pt-6 border-t border-[#262626]">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{node.stat1.split(':')[0]}:</span>
                <span className="font-mono font-bold text-gray-300">{node.stat1.split(':')[1].trim()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{node.stat2.split(':')[0]}:</span>
                <span className="font-mono font-bold text-gray-300">{node.stat2.split(':')[1].trim()}</span>
              </div>
              {node.stat3 && (
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">{node.stat3.split(':')[0]}:</span>
                  <span className="font-mono font-bold text-gray-300">{node.stat3.split(':')[1].trim()}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeployTab() {
  return (
    <div className="flex flex-col h-full max-w-[1400px] mx-auto w-full">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Deploy Your Stack</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          You've seen the full journey - from capturing events in the browser to delivering AI-powered recommendations. Now it's time to make it real! This section shows you how to get started with <span className="text-[#E0004D] font-medium">MetaRouter</span> and <span className="text-blue-400 font-medium">Google Cloud Platform</span>. You'll learn what infrastructure you need, how to set up the SDK, and how to connect the pieces. Each step includes code examples, integration guides, and links to documentation. Ready to build your own <span className="text-[#E0004D] font-medium">AI-powered data pipeline</span>?
        </p>
        <p className="text-gray-500 text-sm">Built for Google Cloud. Powered by Gemini AI.</p>
      </div>

      <div className="max-w-4xl mx-auto w-full">
        <div className="bg-[#101018] border border-[#262626] rounded-3xl p-10 flex flex-col items-center text-center">
          
          {/* Logos */}
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-[#0a0a0a] rounded-2xl flex items-center justify-center border border-[#262626]">
              <Database className="w-10 h-10 text-[#E0004D]" />
            </div>
            <div className="text-gray-500 font-bold text-xl">×</div>
            <div className="w-20 h-20 bg-[#0a0a0a] rounded-2xl flex items-center justify-center border border-[#262626]">
              <Cloud className="w-10 h-10 text-blue-400" />
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4">Launch MetaRouter from Google Cloud Marketplace</h3>
          <p className="text-gray-400 mb-10 max-w-2xl">
            Deploy a complete event infrastructure with real-time AI activation — validated, enriched, and ready for Gemini AI in minutes
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-6">
            <div className="bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 text-left">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <h4 className="font-bold">Pre-configured Pipeline</h4>
              </div>
              <p className="text-gray-400 text-sm pl-8">Pub/Sub, BigQuery, and Gemini AI endpoints ready out-of-the-box</p>
            </div>
            <div className="bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 text-left">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-5 h-5 text-blue-500" />
                <h4 className="font-bold">Auto-scaling Infrastructure</h4>
              </div>
              <p className="text-gray-400 text-sm pl-8">Handle 10K+ events/sec with zero manual tuning</p>
            </div>
            <div className="bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 text-left">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-5 h-5 text-[#E0004D]" />
                <h4 className="font-bold">Real-time ID Resolution</h4>
              </div>
              <p className="text-gray-400 text-sm pl-8">Cross-device identity stitching with embedding similarity</p>
            </div>
            <div className="bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 text-left">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                <h4 className="font-bold">Privacy & Compliance</h4>
              </div>
              <p className="text-gray-400 text-sm pl-8">Built-in PII scrubbing and consent management</p>
            </div>
          </div>

          {/* Toggle Box */}
          <div className="bg-[#0a0a0a] border border-[#262626] rounded-xl p-6 w-full flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="text-[#E0004D]">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="font-bold">Enable Browser Embeddings SDK</h4>
                <p className="text-gray-400 text-sm">Capture Gemini & ChatGPT context for superior intent prediction</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-[#E0004D] rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>

          <button className="bg-[#E0004D] hover:bg-[#c00040] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-colors mb-6">
            Deploy in Your GCP Project <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-gray-500 text-sm">Deploy in minutes • Enterprise-ready infrastructure</p>
        </div>
      </div>
    </div>
  );
}
