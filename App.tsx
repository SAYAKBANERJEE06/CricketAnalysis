import React, { useState } from 'react';
import { LayoutDashboard, Users, MapPin, MessageSquareText, Menu, X, Trophy } from 'lucide-react';
import Dashboard from './components/Dashboard';
import PlayerCompare from './components/PlayerCompare';
import VenueStats from './components/VenueStats';
import AIAnalyst from './components/AIAnalyst';

type View = 'dashboard' | 'comparison' | 'venues' | 'ai';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ view, label, icon: Icon }: { view: View; label: string; icon: any }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all ${
        currentView === view 
          ? 'bg-indigo-50 text-indigo-700 font-medium' 
          : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 fixed h-full z-10">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <Trophy size={20} />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">CricSight</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <NavItem view="dashboard" label="Dashboard" icon={LayoutDashboard} />
          <NavItem view="comparison" label="Player Analytics" icon={Users} />
          <NavItem view="venues" label="Venue Insights" icon={MapPin} />
          <NavItem view="ai" label="AI Analyst" icon={MessageSquareText} />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
             <p className="text-xs text-slate-500 font-medium mb-2">Did you know?</p>
             <p className="text-xs text-slate-400">Australia has won the most titles (6).</p>
          </div>
        </div>
      </aside>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <span className="font-bold text-xl">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <nav className="p-4 space-y-2">
            <NavItem view="dashboard" label="Dashboard" icon={LayoutDashboard} />
            <NavItem view="comparison" label="Player Analytics" icon={Users} />
            <NavItem view="venues" label="Venue Insights" icon={MapPin} />
            <NavItem view="ai" label="AI Analyst" icon={MessageSquareText} />
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-4 lg:p-8">
        <header className="flex justify-between items-center mb-8">
          <div className="lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-white rounded-lg border border-slate-200">
              <Menu size={20} />
            </button>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {currentView === 'dashboard' && 'World Cup Overview'}
              {currentView === 'comparison' && 'Player Comparison'}
              {currentView === 'venues' && 'Geospatial Analysis'}
              {currentView === 'ai' && 'Ask the AI Analyst'}
            </h2>
            <p className="text-slate-500 text-sm">Real-time visualizations and historical insights</p>
          </div>
        </header>

        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'comparison' && <PlayerCompare />}
        {currentView === 'venues' && <VenueStats />}
        {currentView === 'ai' && <AIAnalyst />}
      </main>
    </div>
  );
};

export default App;