import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, Users, Calendar, BookOpen, FileText, DollarSign, 
  Briefcase, AlertCircle, ShoppingBag, Bus, Home, Building, 
  Bell, FileCheck, BarChart2, Settings, LogOut, Menu, X, Command, User, Shield
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { NotificationBell } from '../features/notifications/components/NotificationBell';
import { CommandPalette } from '../components/shared/CommandPalette';

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
  permission?: string;
}

const NAVIGATION_ITEMS: NavItem[] = [
  { name: 'Dashboard & Reports', path: '/reports', icon: BarChart2 },
  { name: 'Students', path: '/students', icon: GraduationCap },
  { name: 'Faculty & Teachers', path: '/teachers', icon: Users },
  { name: 'Attendance', path: '/attendance', icon: Calendar },
  { name: 'Library', path: '/library', icon: BookOpen },
  { name: 'Exams & Marks', path: '/exams', icon: FileText },
  { name: 'Fees & Invoices', path: '/fees', icon: DollarSign },
  { name: 'Placement & Jobs', path: '/placement', icon: Briefcase },
  { name: 'Complaints', path: '/complaints', icon: AlertCircle },
  { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
  { name: 'Bus & Transport', path: '/bus', icon: Bus },
  { name: 'Hostels & Rooms', path: '/hostel', icon: Home },
  { name: 'Departments & Hierarchy', path: '/admin/organization', icon: Building },
  { name: 'Dynamic Roles', path: '/admin/roles', icon: Shield },
  { name: 'Dynamic Menus', path: '/admin/menus', icon: Menu },
  { name: 'Dynamic Excel Import', path: '/admin/excel-import', icon: FileText },
  { name: 'Events & Calendar', path: '/events', icon: Calendar },
  { name: 'Notifications', path: '/notifications', icon: Bell },
  { name: 'Transfer Certificate', path: '/tc', icon: FileCheck },
  { name: 'Admin & Settings', path: '/admin', icon: Settings },
];

export const DashboardLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden">
      <CommandPalette />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900/90 border-r border-slate-800/80 
        backdrop-blur-md flex flex-col transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800/80">
          <Link to="/reports" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-white block leading-none">CampusLife<span className="text-indigo-400">OS</span></span>
              <span className="text-[10px] font-medium text-slate-400 tracking-wider uppercase block mt-0.5">Enterprise ERP</span>
            </div>
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 group
                  ${isActive 
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/20 font-semibold' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'}
                `}
              >
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                <span className="truncate">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Info Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-semibold text-xs shrink-0">
                {user?.fullName ? user.fullName.substring(0, 2).toUpperCase() : 'AD'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">{user?.fullName || 'Administrator'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.email || 'admin@campuslife.edu'}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-slate-900/80 border-b border-slate-800/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            {/* Quick Cmd+K Launcher Indicator */}
            <button
              onClick={() => {
                const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true });
                window.dispatchEvent(event);
              }}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800 text-xs transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Search modules...</span>
              <kbd className="text-[10px] bg-slate-700/60 px-1.5 py-0.5 rounded font-mono text-slate-300">Ctrl K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell Dropdown Component */}
            <NotificationBell userId={user?.id || 'static-admin-001'} />

            {/* Role Badge */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium">
              <Shield className="w-3 h-3" />
              <span>{user?.role || 'Super Admin'}</span>
            </div>
          </div>
        </header>

        {/* Page Body Container */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
