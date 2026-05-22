import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, Shield, Stethoscope, FileText, Home, Bell, CreditCard, Share2, Activity, CheckSquare, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

type Role = 'patient' | 'doctor' | 'insurance';

interface LayoutProps {
    children: React.ReactNode;
    currentRole: Role;
    onRoleChange: (role: Role) => void;
}

export function Layout({ children, currentRole, onRoleChange }: LayoutProps) {
    const location = useLocation();
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    const navItems = {
        patient: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: FileText, label: 'My Documents', path: '/documents' },
            { icon: CreditCard, label: 'Billing & Disputes', path: '/billing' },
            { icon: Share2, label: 'My Referrals', path: '/referrals' },
        ],
        doctor: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: Users, label: 'Patients', path: '/patients' },
            { icon: FileText, label: 'Prior Auth Requests', path: '/prior-auth' },
            { icon: Share2, label: 'Referrals', path: '/referrals' },
            { icon: Activity, label: 'Care Gaps', path: '/care-gaps' },
            { icon: CheckSquare, label: 'Eligibility Check', path: '/eligibility' },
            { icon: CreditCard, label: 'Billing Disputes', path: '/billing' },
            { icon: Stethoscope, label: 'Mock EHR Demo', path: '/ehr' },
        ],
        insurance: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: Shield, label: 'Claims Review', path: '/claims' },
            { icon: Activity, label: 'Care Gaps', path: '/care-gaps' },
            { icon: CheckSquare, label: 'Eligibility', path: '/eligibility' },
            { icon: Stethoscope, label: 'Mock EHR Demo', path: '/ehr' },
        ],
    };

    const roleStyles = {
        patient: {
            buttonActive: 'bg-blue-50/60 text-blue-700 shadow-sm border-l-2 border-blue-500 font-semibold backdrop-blur-sm',
            buttonHover: 'hover:bg-slate-100/40 text-slate-600 hover:text-slate-900',
            accent: 'text-blue-500',
            border: 'border-blue-100',
            glow: 'shadow-glow-blue-light',
        },
        doctor: {
            buttonActive: 'bg-emerald-50/60 text-emerald-700 shadow-sm border-l-2 border-emerald-500 font-semibold backdrop-blur-sm',
            buttonHover: 'hover:bg-slate-100/40 text-slate-600 hover:text-slate-900',
            accent: 'text-emerald-500',
            border: 'border-emerald-100',
            glow: 'shadow-glow-emerald-light',
        },
        insurance: {
            buttonActive: 'bg-indigo-50/60 text-indigo-700 shadow-sm border-l-2 border-indigo-500 font-semibold backdrop-blur-sm',
            buttonHover: 'hover:bg-slate-100/40 text-slate-600 hover:text-slate-900',
            accent: 'text-indigo-500',
            border: 'border-indigo-100',
            glow: 'shadow-glow-indigo-light',
        },
    };

    const activeRoleStyle = roleStyles[currentRole];

    return (
        <div className="min-h-screen bg-mesh-grid-light bg-grid-pattern-light flex font-sans antialiased overflow-hidden relative">
            {/* Drifting Ambient Light Blobs */}
            <div className="absolute top-[-10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-blue-100/30 blur-[130px] pointer-events-none animate-float-orb-1 z-0" />
            <div className="absolute bottom-[-15%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-100/25 blur-[130px] pointer-events-none animate-float-orb-2 z-0" />

            {/* Sidebar Wrapper */}
            <div className="p-4 pr-0 h-screen flex shrink-0 z-20 relative">
                <aside className="w-64 flex flex-col justify-between glass-panel-light rounded-3xl border border-slate-200/50 shadow-premium relative overflow-hidden">
                    {/* Decorative background shapes */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_45%)] pointer-events-none" />
                    <div className="absolute bottom-40 left-0 right-0 h-40 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.25),transparent_75%)] pointer-events-none" />

                    <div>
                        {/* Header/Logo */}
                        <div className="p-6 border-b border-slate-200/50 backdrop-blur-sm">
                            <h1 className="text-2xl font-extrabold flex items-center gap-2.5 tracking-tight text-slate-800">
                                <div className={cn(
                                    "h-9 w-9 rounded-xl flex items-center justify-center border shadow-inner transition-colors duration-500",
                                    currentRole === 'patient' ? 'bg-blue-50 border-blue-200/60 text-blue-500' :
                                    currentRole === 'doctor' ? 'bg-emerald-50 border-emerald-200/60 text-emerald-500' :
                                    'bg-indigo-50 border-indigo-200/60 text-indigo-500'
                                )}>
                                    <Shield className={cn(
                                        "h-5 w-5 animate-pulse-glow transition-colors duration-500",
                                        currentRole === 'patient' ? 'text-blue-500' :
                                        currentRole === 'doctor' ? 'text-emerald-500' :
                                        'text-indigo-500'
                                    )} />
                                </div>
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 font-extrabold">CareBridge</span>
                            </h1>
                            <p className="text-[9px] font-extrabold uppercase tracking-widest text-slate-500 mt-2 flex items-center gap-1.5">
                                <Sparkles className={cn(
                                    "h-2.5 w-2.5 transition-colors duration-500",
                                    currentRole === 'patient' ? 'text-blue-500' :
                                    currentRole === 'doctor' ? 'text-emerald-500' :
                                    'text-indigo-500'
                                )} />
                                Unified Health Platform
                            </p>
                        </div>

                        {/* Navigation */}
                        <nav className="mt-6 px-4 space-y-1 max-h-[calc(100vh-320px)] overflow-y-auto">
                            {navItems[currentRole].map((item) => {
                                const isActive = location.pathname === item.path;
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-300 relative group",
                                            isActive
                                                ? activeRoleStyle.buttonActive
                                                : activeRoleStyle.buttonHover
                                        )}
                                    >
                                        <item.icon className={cn(
                                            "h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110",
                                            isActive ? activeRoleStyle.accent : "text-slate-400 group-hover:text-slate-700"
                                        )} />
                                        <span>{item.label}</span>
                                        {isActive && (
                                            <span className={cn(
                                                "absolute right-3 w-1.5 h-1.5 rounded-full",
                                                currentRole === 'patient' ? 'bg-blue-500' : currentRole === 'doctor' ? 'bg-emerald-500' : 'bg-indigo-500'
                                            )} />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Role Switcher (Simulation Only) */}
                    <div className="p-4 bg-white/30 backdrop-blur-md border-t border-slate-200/50 z-10">
                        <p className="text-[9px] uppercase tracking-wider text-slate-400 mb-2.5 font-extrabold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                            Simulate Role View
                        </p>
                        <div className="space-y-1.5">
                            <button
                                onClick={() => onRoleChange('patient')}
                                className={cn(
                                    "w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold flex items-center justify-between transition-all duration-300 border",
                                    currentRole === 'patient'
                                        ? "bg-white/80 text-slate-900 border-slate-200/80 shadow-sm"
                                        : "text-slate-500 border-transparent hover:bg-white/40 hover:text-slate-800"
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    <Users className="h-3.5 w-3.5 text-blue-500" /> Patient Portal
                                </span>
                                {currentRole === 'patient' && <span className="text-[8px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wider">Active</span>}
                            </button>
                            <button
                                onClick={() => onRoleChange('doctor')}
                                className={cn(
                                    "w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold flex items-center justify-between transition-all duration-300 border",
                                    currentRole === 'doctor'
                                        ? "bg-white/80 text-slate-900 border-slate-200/80 shadow-sm"
                                        : "text-slate-500 border-transparent hover:bg-white/40 hover:text-slate-800"
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    <Stethoscope className="h-3.5 w-3.5 text-emerald-500" /> Provider Portal
                                </span>
                                {currentRole === 'doctor' && <span className="text-[8px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wider">Active</span>}
                            </button>
                            <button
                                onClick={() => onRoleChange('insurance')}
                                className={cn(
                                    "w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold flex items-center justify-between transition-all duration-300 border",
                                    currentRole === 'insurance'
                                        ? "bg-white/80 text-slate-900 border-slate-200/80 shadow-sm"
                                        : "text-slate-500 border-transparent hover:bg-white/40 hover:text-slate-800"
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    <Shield className="h-3.5 w-3.5 text-indigo-500" /> Insurer Portal
                                </span>
                                {currentRole === 'insurance' && <span className="text-[8px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wider">Active</span>}
                            </button>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden p-4 relative z-10">
                {/* Header */}
                <header className="h-16 glass-panel-light rounded-2xl border border-slate-200/50 flex items-center justify-between px-6 shrink-0 mb-4 shadow-sm relative z-20">
                    <div className="flex items-center gap-3">
                        <span className={cn(
                            "px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                            currentRole === 'patient' ? "bg-blue-50/50 text-blue-600 border-blue-200/60 shadow-sm" :
                            currentRole === 'doctor' ? "bg-emerald-50/50 text-emerald-600 border-emerald-200/60 shadow-sm" :
                            "bg-indigo-50/50 text-indigo-600 border-indigo-200/60 shadow-sm"
                        )}>
                            {currentRole} view
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Notifications */}
                        <div className="relative">
                            <button
                                onClick={() => setNotificationsOpen(!notificationsOpen)}
                                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100/40 rounded-xl transition-all relative"
                            >
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-red-500 rounded-full border border-white animate-pulse" />
                            </button>

                            {notificationsOpen && (
                                <div className="absolute right-0 mt-3 w-80 glass-panel-light rounded-2xl shadow-lg border border-slate-200/80 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="flex justify-between items-center mb-3">
                                        <h4 className="font-bold text-slate-800 text-sm">Notifications</h4>
                                        <button onClick={() => setNotificationsOpen(false)} className="text-xs text-blue-600 hover:underline font-bold">Mark all read</button>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="p-2.5 rounded-xl bg-red-50/80 hover:bg-red-100/50 transition-colors border border-red-200 flex gap-2">
                                            <div className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0 mt-2" />
                                            <div>
                                                <p className="text-xs font-bold text-red-800">Janumet Prior Auth Required</p>
                                                <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Your prescription needs justification.</p>
                                            </div>
                                        </div>
                                        <div className="p-2.5 rounded-xl hover:bg-slate-100/30 transition-colors flex gap-2">
                                            <div className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0 mt-2" />
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Surprise Bill coding mismatch</p>
                                                <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Potential billing error on Knee MRI detected.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Profile Info */}
                        <div className="flex items-center gap-3 pl-3 border-l border-slate-200/80">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold text-slate-800">
                                    {currentRole === 'patient' && "Sarah Connor"}
                                    {currentRole === 'doctor' && "Dr. Marcus Smith, MD"}
                                    {currentRole === 'insurance' && "Aetna Review Board"}
                                </p>
                                <p className="text-[9px] text-slate-400 font-bold tracking-tight">
                                    {currentRole === 'patient' && "Member ID: #8839201"}
                                    {currentRole === 'doctor' && "NPI ID: #1029384756"}
                                    {currentRole === 'insurance' && "Operator ID: #990112"}
                                </p>
                            </div>
                            <div className={cn(
                                "h-9 w-9 rounded-xl text-white font-extrabold flex items-center justify-center text-sm shadow-md transition-all duration-300",
                                currentRole === 'patient' ? "bg-blue-600 shadow-blue-500/20" :
                                currentRole === 'doctor' ? "bg-emerald-600 shadow-emerald-500/20" :
                                "bg-indigo-600 shadow-indigo-500/20"
                            )}>
                                {currentRole[0].toUpperCase()}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Outlet */}
                <main className="flex-1 overflow-y-auto p-8 min-w-0 bg-white/35 backdrop-blur-lg border border-slate-200/50 rounded-3xl shadow-sm relative z-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
