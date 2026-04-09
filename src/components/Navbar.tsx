import React from 'react';
import { Menu, Search, Bell, Sun, Moon, MapPin, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { MOCK_PROJECTS } from '../data/mockData';
import { VoiceInput } from './VoiceInput';
import { parseGlobalVoiceInput, GlobalVoiceAction } from '../services/geminiService';
import { useApp } from '../context/AppContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { updateInventory, addInvoice, setSidebarOpen } = useApp();
  const [selectedProject, setSelectedProject] = React.useState(MOCK_PROJECTS[0]);

  const handleGlobalVoice = (action: GlobalVoiceAction) => {
    if (action.intent === 'NAVIGATE' && action.data.path) {
      navigate(action.data.path);
    } else if (action.intent === 'UPDATE_INVENTORY') {
      updateInventory(action.data);
    } else if (action.intent === 'CREATE_INVOICE') {
      addInvoice(action.data);
    }
  };

  return (
    <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-40 transition-colors duration-300">
      <div className="flex items-center gap-4 lg:gap-8 flex-1">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="relative group hidden sm:block">
          <button className="flex items-center gap-3 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
            <MapPin className="w-4 h-4 text-blue-500" />
            <span className="font-medium text-slate-700 dark:text-slate-200">{selectedProject.name}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <div className="relative max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search materials, invoices, suppliers..."
            className="w-full pl-12 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <VoiceInput 
          variant="compact" 
          customParser={parseGlobalVoiceInput}
          onParsed={handleGlobalVoice}
        />

        <button 
          onClick={toggleTheme}
          className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>

        <div className="h-10 w-px bg-slate-200 dark:border-slate-800 mx-2"></div>

        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-500 transition-colors">Alex Johnson</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Site Manager</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 p-0.5 shadow-lg">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
              alt="Avatar" 
              className="w-full h-full rounded-[10px] bg-white"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
