import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Users, Lock, Settings as SettingsIcon, FileText } from 'lucide-react';
import { AdminKpiWidgets } from '../components/AdminKpiWidgets';
import { QuickActionsLaunchpad } from '../components/QuickActionsLaunchpad';
import { RecentActivityStream } from '../components/RecentActivityStream';
import { SystemHealthWidget } from '../components/SystemHealthWidget';
import { UserManagementTable } from '../components/UserManagementTable';
import { RolePermissionMatrix } from '../components/RolePermissionMatrix';
import { BrandingSettingsForm } from '../components/BrandingSettingsForm';
import { SecuritySettingsForm } from '../components/SecuritySettingsForm';
import { IntegrationSettingsForm } from '../components/IntegrationSettingsForm';
import { ThemeSettingsForm } from '../components/ThemeSettingsForm';
import { cn } from '../../../lib/cn';

const tabs = [
    { id: 'overview', label: 'Overview', icon: ShieldCheck },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'roles', label: 'Roles', icon: Lock },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'audit', label: 'Audit Logs', icon: FileText },
];

export const AdminDashboardPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [activeSettingTab, setActiveSettingTab] = useState('branding');

    return (
        <div className="min-h-screen bg-[#0F172A] p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Super Admin Portal</h1>
                        <p className="text-slate-400 mt-1">Manage system configurations, users, and security.</p>
                    </div>
                </header>

                <div className="flex space-x-1 bg-[#1E293B] p-1 rounded-lg border border-slate-700/50 w-full overflow-x-auto hide-scrollbar">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all whitespace-nowrap",
                                activeTab === tab.id 
                                    ? "bg-indigo-500/10 text-indigo-400" 
                                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                            )}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <AdminKpiWidgets />
                                <QuickActionsLaunchpad />
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    <div className="lg:col-span-2">
                                        <RecentActivityStream />
                                    </div>
                                    <div>
                                        <SystemHealthWidget />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="space-y-6">
                                <UserManagementTable />
                            </div>
                        )}

                        {activeTab === 'roles' && (
                            <div className="space-y-6">
                                <RolePermissionMatrix />
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="bg-[#1E293B] rounded-xl border border-slate-700/50 flex flex-col md:flex-row overflow-hidden min-h-[500px]">
                                <div className="w-full md:w-64 bg-slate-800/30 border-r border-slate-700/50 p-4 space-y-1">
                                    {[
                                        { id: 'branding', label: 'Branding' },
                                        { id: 'security', label: 'Security' },
                                        { id: 'integration', label: 'Integrations' },
                                        { id: 'theme', label: 'Theme UI' },
                                    ].map(st => (
                                        <button
                                            key={st.id}
                                            onClick={() => setActiveSettingTab(st.id)}
                                            className={cn(
                                                "w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                                                activeSettingTab === st.id ? "bg-indigo-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                            )}
                                        >
                                            {st.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex-1 p-6 lg:p-8">
                                    {activeSettingTab === 'branding' && <BrandingSettingsForm />}
                                    {activeSettingTab === 'security' && <SecuritySettingsForm />}
                                    {activeSettingTab === 'integration' && <IntegrationSettingsForm />}
                                    {activeSettingTab === 'theme' && <ThemeSettingsForm />}
                                </div>
                            </div>
                        )}

                        {activeTab === 'audit' && (
                            <div className="bg-[#1E293B] rounded-xl border border-slate-700/50 p-6 flex items-center justify-center min-h-[400px]">
                                <p className="text-slate-400">Audit Logs Table coming soon...</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

            </div>
        </div>
    );
};
