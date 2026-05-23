import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Users, Shield, Stethoscope, FileText, Home, Bell, Sparkles, Pill, Cpu, ChevronDown, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';
import { useApp, type Role } from '../context/AppContext';

interface LayoutProps {
    children: React.ReactNode;
    currentRole: Role;
    onRoleChange: (role: Role) => void;
}

export function Layout({ children, currentRole, onRoleChange }: LayoutProps) {
    const location = useLocation();
    const navigate = useNavigate();
    const { request, rxDispensed, resetDemo } = useApp();
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
    const [dismissedNotifications, setDismissedNotifications] = useState<string[]>([]);

    // Dynamic handoff state computation (MDF-3)
    const getPendingActions = (role: Role) => {
        if (role === 'doctor') {
            return (request.status === 'denied_initial' || request.status === 'action_required_doctor') ? 1 : 0;
        }
        if (role === 'insurance') {
            return request.status === 'pending_insurance' ? 1 : 0;
        }
        if (role === 'pharmacy') {
            return (request.status === 'approved' && !rxDispensed) ? 1 : 0;
        }
        return 0;
    };

    const totalOtherPending = (['patient', 'doctor', 'insurance', 'pharmacy'] as Role[])
        .filter(r => r !== currentRole)
        .reduce((sum, r) => sum + getPendingActions(r), 0);

    // Reactive notifications (N-4)
    const activeNotifications: { id: string; title: string; desc: string; type: string }[] = [];
    if (request.status === 'denied_initial' || request.status === 'action_required_doctor') {
        if (!dismissedNotifications.includes('janumet_pa')) {
            activeNotifications.push({
                id: 'janumet_pa',
                title: 'Janumet Prior Auth Required',
                desc: 'Your prescription needs justification.',
                type: 'error'
            });
        }
    }
    if (!dismissedNotifications.includes('mri_bill')) {
        activeNotifications.push({
            id: 'mri_bill',
            title: 'Surprise Bill coding mismatch',
            desc: 'Potential billing error on Knee MRI detected.',
            type: 'info'
        });
    }

    const navItems = {
        patient: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: FileText, label: 'My Documents', path: '/documents' },
        ],
        doctor: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: Pill, label: 'Clean Rx Engine', path: '/prescribe-engine' },
            { icon: Cpu, label: 'Coder Cockpit', path: '/coder-cockpit' },
            { icon: Users, label: 'Patients', path: '/patients' },
            { icon: FileText, label: 'Prior Auth Requests', path: '/prior-auth' },
            { icon: Stethoscope, label: 'Mock EHR Demo', path: '/ehr' },
        ],
        insurance: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: Pill, label: 'Clean Rx Engine', path: '/prescribe-engine' },
            { icon: Cpu, label: 'Coder Cockpit', path: '/coder-cockpit' },
            { icon: Shield, label: 'Claims Review', path: '/claims' },
            { icon: Stethoscope, label: 'Mock EHR Demo', path: '/ehr' },
        ],
        pharmacy: [
            { icon: Home, label: 'Dashboard', path: '/' },
            { icon: Pill, label: 'Clean Rx Engine', path: '/prescribe-engine' },
            { icon: Stethoscope, label: 'Mock EHR Demo', path: '/ehr' },
        ],
    };

    const roleStyles = {
        patient: {
            buttonActive: 'bg-[#ff5a1f]/15 text-[#ff5a1f] shadow-sm border-l-2 border-[#ff5a1f] font-semibold backdrop-blur-sm',
            buttonHover: 'hover:bg-white/5 text-slate-400 hover:text-slate-100',
            accent: 'text-[#ff5a1f]',
            border: 'border-[#ff5a1f]/20',
            glow: 'shadow-glow-amber-light',
        },
        doctor: {
            buttonActive: 'bg-emerald-500/15 text-emerald-400 shadow-sm border-l-2 border-emerald-400 font-semibold backdrop-blur-sm',
            buttonHover: 'hover:bg-white/5 text-slate-400 hover:text-slate-100',
            accent: 'text-emerald-400',
            border: 'border-emerald-500/20',
            glow: 'shadow-glow-emerald-light',
        },
        insurance: {
            buttonActive: 'bg-indigo-500/15 text-indigo-400 shadow-sm border-l-2 border-indigo-400 font-semibold backdrop-blur-sm', // Fixed typo N-1
            buttonHover: 'hover:bg-white/5 text-slate-400 hover:text-slate-100',
            accent: 'text-indigo-400',
            border: 'border-indigo-500/20',
            glow: 'shadow-glow-indigo-light',
        },
        pharmacy: {
            buttonActive: 'bg-amber-500/15 text-amber-400 shadow-sm border-l-2 border-amber-400 font-semibold backdrop-blur-sm',
            buttonHover: 'hover:bg-white/5 text-slate-400 hover:text-slate-100',
            accent: 'text-amber-400',
            border: 'border-amber-500/20',
            glow: 'shadow-glow-amber-light',
        },
    };

    const roleDisplayNames = {
        patient: 'Patient View',
        doctor: 'Provider View',
        insurance: 'Insurer View',
        pharmacy: 'Pharmacy View'
    };

    const roleAvatars = {
        patient: 'S', // Sarah Connor
        doctor: 'M',  // Dr. Marcus Smith
        insurance: 'B', // BCBS Review Board
        pharmacy: 'C'  // CVS Pharmacy
    };

    const activeRoleStyle = roleStyles[currentRole];

    return (
        <div className="min-h-screen bg-mesh-grid-dark bg-grid-pattern-dark flex font-sans antialiased overflow-hidden relative">
            {/* Drifting Ambient Light Blobs */}
            <div className="absolute top-[-10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-[#ff5a1f]/10 blur-[130px] pointer-events-none animate-float-orb-1 z-0" />
            <div className="absolute bottom-[-15%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-500/8 blur-[130px] pointer-events-none animate-float-orb-2 z-0" />

            {/* Sidebar Wrapper */}
            <div className="p-4 pr-0 h-screen flex shrink-0 z-20 relative">
                <aside className="w-64 flex flex-col justify-between glass-panel rounded-3xl border border-white/5 shadow-premium relative overflow-hidden">
                    {/* Decorative background shapes */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.03),transparent_45%)] pointer-events-none" />
                    <div className="absolute bottom-40 left-0 right-0 h-40 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.01),transparent_75%)] pointer-events-none" />

                    <div>
                        {/* Header/Logo */}
                        <div className="p-6 border-b border-white/5 backdrop-blur-sm">
                            <h1 className="text-2xl font-extrabold flex items-center gap-2.5 tracking-tight text-white">
                                <div className={cn(
                                    "h-9 w-9 rounded-xl flex items-center justify-center border shadow-inner transition-colors duration-500",
                                    currentRole === 'patient' ? 'bg-[#ff5a1f]/10 border-[#ff5a1f]/20 text-[#ff5a1f]' :
                                    currentRole === 'doctor' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                                    currentRole === 'insurance' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' :
                                    'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                )}>
                                    <Shield className={cn(
                                        "h-5 w-5 animate-pulse-glow transition-colors duration-500",
                                        currentRole === 'patient' ? 'text-[#ff5a1f]' :
                                        currentRole === 'doctor' ? 'text-emerald-400' :
                                        currentRole === 'insurance' ? 'text-indigo-400' :
                                        'text-amber-400'
                                    )} />
                                </div>
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300 font-extrabold">InSTinct</span>
                            </h1>
                            <p className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mt-2 flex items-center gap-1.5">
                                <Sparkles className={cn(
                                    "h-2.5 w-2.5 transition-colors duration-500",
                                    currentRole === 'patient' ? 'text-[#ff5a1f]' :
                                    currentRole === 'doctor' ? 'text-emerald-400' :
                                    currentRole === 'insurance' ? 'text-indigo-400' :
                                    'text-amber-400' // Fixed missing pharmacy role color (N-3)
                                )} />
                                Clinical Intelligence Platform {/* Fixed subtitle (BR-3) */}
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
                                            isActive ? activeRoleStyle.accent : "text-slate-500 group-hover:text-slate-200"
                                        )} />
                                        <span>{item.label}</span>
                                        {isActive && (
                                            <span className={cn(
                                                "absolute right-3 w-1.5 h-1.5 rounded-full",
                                                currentRole === 'patient' ? 'bg-[#ff5a1f]' :
                                                currentRole === 'doctor' ? 'bg-emerald-400' :
                                                currentRole === 'insurance' ? 'bg-indigo-400' :
                                                'bg-amber-400' // Fixed typo N-2
                                            )} />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Role Switcher (Simulation Only) */}
                    <div 
                        className="p-4 bg-white/3 backdrop-blur-md border-t border-white/5 z-30 relative"
                        onMouseLeave={() => setRoleDropdownOpen(false)}
                    >
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-extrabold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                                Simulate Role View
                            </p>
                            {totalOtherPending > 0 && (
                                <span className="bg-[#ff5a1f]/20 text-[#ff5a1f] text-[8px] font-extrabold px-1.5 py-0.5 rounded border border-[#ff5a1f]/35 animate-pulse uppercase tracking-wider">
                                    {totalOtherPending} Pending
                                </span>
                            )}
                        </div>
                        <div className="relative">
                            <button
                                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                                className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all duration-300 border border-white/10 bg-white/5 hover:bg-white/10 text-white shadow-sm"
                            >
                                <span className="flex items-center gap-2">
                                    {currentRole === 'patient' && <Users className="h-4 w-4 text-[#ff5a1f]" />}
                                    {currentRole === 'doctor' && <Stethoscope className="h-4 w-4 text-emerald-400" />}
                                    {currentRole === 'insurance' && <Shield className="h-4 w-4 text-indigo-400" />}
                                    {currentRole === 'pharmacy' && <Pill className="h-4 w-4 text-amber-400" />}
                                    
                                    {currentRole === 'patient' && "Patient Portal"}
                                    {currentRole === 'doctor' && "Provider Portal"}
                                    {currentRole === 'insurance' && "Insurer Portal"}
                                    {currentRole === 'pharmacy' && "Pharmacy Portal"}
                                </span>
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                            </button>

                            {roleDropdownOpen && (
                                <div className="absolute bottom-full left-0 right-0 mb-2 bg-[#121418]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-1.5 z-50 space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-150">
                                    {[
                                        { role: 'patient', label: 'Patient Portal', icon: Users, color: 'text-[#ff5a1f]', bg: 'hover:bg-[#ff5a1f]/10' },
                                        { role: 'doctor', label: 'Provider Portal', icon: Stethoscope, color: 'text-emerald-400', bg: 'hover:bg-emerald-500/10' },
                                        { role: 'insurance', label: 'Insurer Portal', icon: Shield, color: 'text-indigo-400', bg: 'hover:bg-indigo-500/10' },
                                        { role: 'pharmacy', label: 'Pharmacy Portal', icon: Pill, color: 'text-amber-400', bg: 'hover:bg-amber-500/10' },
                                    ].map((item) => {
                                        const Icon = item.icon;
                                        const isActive = currentRole === item.role;
                                        const pCount = getPendingActions(item.role as Role);
                                        return (
                                            <button
                                                key={item.role}
                                                onClick={() => {
                                                    onRoleChange(item.role as Role);
                                                    setRoleDropdownOpen(false);
                                                    navigate('/'); // N-5
                                                }}
                                                className={cn(
                                                    "w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-all duration-200",
                                                    isActive 
                                                        ? "bg-white/10 text-white font-bold" 
                                                        : "text-slate-400 hover:text-slate-200 " + item.bg
                                                )}
                                            >
                                                <span className="flex items-center gap-2">
                                                    <Icon className={cn("h-4 w-4", item.color)} />
                                                    {item.label}
                                                    {pCount > 0 && (
                                                        <span className="ml-1 h-3.5 w-3.5 rounded-full bg-rose-500 text-[8px] text-white flex items-center justify-center font-extrabold shadow-sm animate-pulse">
                                                            {pCount}
                                                        </span>
                                                    )}
                                                </span>
                                                {isActive && (
                                                    <span className="text-[8px] bg-white/10 text-slate-350 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wider">
                                                        Active
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </aside>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden p-4 relative z-10">
                {/* Header */}
                <header className="h-16 glass-panel rounded-2xl border border-white/5 flex items-center justify-between px-6 shrink-0 mb-4 shadow-sm relative z-20">
                    <div className="flex items-center gap-3">
                        <span className={cn(
                            "px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                            currentRole === 'patient' ? "bg-[#ff5a1f]/10 text-[#ff5a1f] border-[#ff5a1f]/20 shadow-sm" :
                            currentRole === 'doctor' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-sm" :
                            currentRole === 'insurance' ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-sm" :
                            "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-sm"
                        )}>
                            {roleDisplayNames[currentRole]} {/* Fixed N-6 */}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Global Demo Reset Button (MDF-1) */}
                        <button
                            onClick={() => {
                                resetDemo();
                                setDismissedNotifications([]);
                                alert("InSTinct Demo State Reset. All forms, state parameters and case history logs restored to initial values.");
                            }}
                            className="p-2 text-slate-400 hover:text-[#ff5a1f] hover:bg-white/5 rounded-xl transition-all relative flex items-center justify-center border border-white/5 shadow-inner"
                            title="Reset Demo to Starting State"
                        >
                            <RotateCcw className="h-4.5 w-4.5" />
                        </button>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                onClick={() => setNotificationsOpen(!notificationsOpen)}
                                className="p-2 text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-xl transition-all relative"
                            >
                                <Bell className="h-5 w-5" />
                                {activeNotifications.length > 0 && (
                                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-[#ff5a1f] rounded-full border border-zinc-950 animate-pulse" />
                                )}
                            </button>

                            {notificationsOpen && (
                                <div className="absolute right-0 mt-3 w-80 glass-panel rounded-2xl shadow-lg border border-white/10 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="flex justify-between items-center mb-3">
                                        <h4 className="font-bold text-white text-sm">Notifications</h4>
                                        <button 
                                            onClick={() => {
                                                setDismissedNotifications(activeNotifications.map(n => n.id));
                                                setNotificationsOpen(false);
                                            }} 
                                            className="text-xs text-[#ff5a1f] hover:underline font-bold"
                                        >
                                            Mark all read
                                        </button>
                                    </div>
                                    <div className="space-y-3">
                                        {activeNotifications.length === 0 ? (
                                            <div className="text-center py-4 text-slate-500 text-xs font-semibold">
                                                No new notifications
                                            </div>
                                        ) : (
                                            activeNotifications.map((notif) => (
                                                <div 
                                                    key={notif.id}
                                                    className={cn(
                                                        "p-2.5 rounded-xl border flex gap-2 relative group transition-colors",
                                                        notif.type === 'error' 
                                                            ? 'bg-red-500/10 border-red-500/20 hover:bg-red-500/15 text-red-400' 
                                                            : 'bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/15 text-slate-200'
                                                    )}
                                                >
                                                    <div className={cn(
                                                        "h-1.5 w-1.5 rounded-full shrink-0 mt-2",
                                                        notif.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                                                    )} />
                                                    <div className="flex-1 pr-4">
                                                        <p className="text-xs font-bold">{notif.title}</p>
                                                        <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{notif.desc}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => setDismissedNotifications(prev => [...prev, notif.id])}
                                                        className="absolute top-2.5 right-2.5 text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Profile Info */}
                        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold text-slate-200">
                                    {currentRole === 'patient' && "Sarah Connor"}
                                    {currentRole === 'doctor' && "Dr. Marcus Smith, MD"}
                                    {currentRole === 'insurance' && "BCBS Review Board"} {/* Unified BCBS I-4 */}
                                    {currentRole === 'pharmacy' && "CVS Pharmacy #5091"}
                                </p>
                                <p className="text-[9px] text-slate-450 font-bold tracking-tight">
                                    {currentRole === 'patient' && "Member ID: #8839201"}
                                    {currentRole === 'doctor' && "NPI ID: #1029384756"}
                                    {currentRole === 'insurance' && "Operator ID: #990112"}
                                    {currentRole === 'pharmacy' && "NCPDP ID: #5091002"}
                                </p>
                            </div>
                            <div className={cn(
                                "h-9 w-9 rounded-xl text-white font-extrabold flex items-center justify-center text-sm shadow-md transition-all duration-300",
                                currentRole === 'patient' ? "bg-[#ff5a1f] shadow-[#ff5a1f]/20" :
                                currentRole === 'doctor' ? "bg-emerald-600 shadow-emerald-500/20" :
                                currentRole === 'insurance' ? "bg-indigo-600 shadow-indigo-500/20" :
                                "bg-amber-600 shadow-amber-500/20"
                            )}>
                                {roleAvatars[currentRole]} {/* Personalized avatars N-7 */}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Outlet */}
                <main className="flex-1 overflow-y-auto p-8 min-w-0 bg-[#0e1014]/65 backdrop-blur-lg border border-white/5 rounded-3xl shadow-sm relative z-10">
                    {children}
                </main>
            </div>
        </div>
    );
}

// Inline X icon definition helper to avoid unused import errors if we need it
function X({ className, onClick }: { className?: string; onClick?: () => void }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className} onClick={onClick}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}
