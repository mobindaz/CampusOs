import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Command, BookOpen, Users, GraduationCap, Calendar, Bell, DollarSign, Briefcase, AlertCircle, Bus, Home, Building, FileText, Settings, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CommandItem {
  id: string;
  title: string;
  category: string;
  path: string;
  icon: React.ElementType;
}

const COMMANDS: CommandItem[] = [
  { id: 'ai-assistant', title: 'AI Student Assistant & Study Planner', category: 'AI Intelligence', path: '/reports', icon: Command },
  { id: 'students', title: 'Student Management Directory', category: 'Modules', path: '/students', icon: GraduationCap },
  { id: 'teachers', title: 'Teacher & Faculty Roster', category: 'Modules', path: '/teachers', icon: Users },
  { id: 'attendance', title: 'Class Attendance Grid', category: 'Modules', path: '/attendance', icon: Calendar },
  { id: 'library', title: 'Library Catalog & Issue Tracking', category: 'Modules', path: '/library', icon: BookOpen },
  { id: 'exams', title: 'Exams, Marks & Transcripts', category: 'Modules', path: '/exams', icon: FileText },
  { id: 'fees', title: 'Fees, Invoices & Receipt Vouchers', category: 'Modules', path: '/fees', icon: DollarSign },
  { id: 'placement', title: 'Placement Drives & Recruiters', category: 'Modules', path: '/placement', icon: Briefcase },
  { id: 'complaints', title: 'Complaints & Grievances', category: 'Modules', path: '/complaints', icon: AlertCircle },
  { id: 'bus', title: 'Bus Passes & Transport Routes', category: 'Modules', path: '/bus', icon: Bus },
  { id: 'hostel', title: 'Hostel Blocks & Bed Allocations', category: 'Modules', path: '/hostel', icon: Home },
  { id: 'departments', title: 'Academic Departments & Programs', category: 'Modules', path: '/departments', icon: Building },
  { id: 'events', title: 'Campus Events & Calendar', category: 'Modules', path: '/events', icon: Calendar },
  { id: 'notifications', title: 'Notification Center & Templates', category: 'Modules', path: '/notifications', icon: Bell },
  { id: 'tc', title: 'Transfer Certificate (TC) Clearance', category: 'Modules', path: '/tc', icon: FileText },
  { id: 'reports', title: 'Enterprise Analytics & Executive Reports', category: 'System', path: '/reports', icon: BarChart2 },
  { id: 'admin', title: 'Super Admin Dashboard & System Settings', category: 'System', path: '/admin', icon: Settings },
];

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredCommands = COMMANDS.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path: string) => {
    navigate(path);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-950/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center px-4 border-b border-slate-800 bg-slate-900/90">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                type="text"
                autoFocus
                placeholder="Type a command or search modules... (Press Esc to exit)"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full py-4 text-slate-100 bg-transparent outline-none placeholder-slate-500 text-sm font-medium"
              />
              <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 bg-slate-800 px-2 py-1 rounded">
                <Command className="w-3 h-3" /> K
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500">No results found for "{query}"</div>
              ) : (
                filteredCommands.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.path)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left transition-all ${
                        isSelected ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-md ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium">{item.title}</div>
                          <div className="text-[11px] text-slate-500">{item.path}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-500 bg-slate-800/60 px-2 py-1 rounded border border-slate-700/50">
                        {item.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Use ↑ ↓ to navigate, Enter to select</span>
              <span>CampusLifeOS Quick Launcher</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
