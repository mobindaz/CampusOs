import React from 'react';

export const ThemeSettingsForm: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h4 className="text-sm font-medium text-slate-300 mb-4">UI Preferences</h4>
                <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <input type="checkbox" id="darkMode" defaultChecked className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-500" />
                    <div>
                        <label htmlFor="darkMode" className="font-medium text-white">Dark Mode Default</label>
                        <p className="text-xs text-slate-400">Force dark mode for all users on first load</p>
                    </div>
                </div>
            </div>
            
            <div>
                <h4 className="text-sm font-medium text-slate-300 mb-4">Glassmorphism Intensity</h4>
                <input type="range" min="0" max="100" defaultValue="50" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
            </div>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                Save Theme Settings
            </button>
        </div>
    );
};
