
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, Shield, Stethoscope, FileText, Home, Menu, Bell, CreditCard, Share2, Activity, CheckSquare } from 'lucide-react';
import { cn } from '../lib/utils';

type Role = 'patient' | 'doctor' | 'insurance';

interface LayoutProps {
    children: React.ReactNode;
    currentRole: Role;
    onRoleChange: (role: Role) => void;
}

export function Layout({ children, currentRole, onRoleChange }: LayoutProps) {
    const location = useLocation();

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

    const roleColors = {
        patient: 'bg-blue-600',
        doctor: 'bg-emerald-600',
        insurance: 'bg-slate-800',
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className={cn("w-64 text-white transition-colors duration-300", roleColors[currentRole])}>
                <div className="p-6">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <Shield className="h-8 w-8" />
                        CareBridge
                    </h1>
                    <p className="text-xs opacity-70 mt-1">Unified Health Platform</p>
                </div>

                <nav className="mt-6 px-4">
                    {navItems[currentRole].map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors",
                                location.pathname === item.path
                                    ? "bg-white/20 font-medium"
                                    : "hover:bg-white/10"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Role Switcher (Simulation Only) */}
                <div className="absolute bottom-0 w-64 p-4 bg-black/20">
                    <p className="text-xs uppercase tracking-wider opacity-50 mb-2 font-bold">Simulate Role</p>
                    <div className="space-y-2">
                        <button
                            onClick={() => onRoleChange('patient')}
                            className={cn("w-full text-left px-3 py-2 rounded text-sm flex items-center gap-2", currentRole === 'patient' ? "bg-white text-blue-900" : "hover:bg-white/10")}
                        >
                            <Users className="h-4 w-4" /> Patient View
                        </button>
                        <button
                            onClick={() => onRoleChange('doctor')}
                            className={cn("w-full text-left px-3 py-2 rounded text-sm flex items-center gap-2", currentRole === 'doctor' ? "bg-white text-emerald-900" : "hover:bg-white/10")}
                        >
                            <Stethoscope className="h-4 w-4" /> Doctor View
                        </button>
                        <button
                            onClick={() => onRoleChange('insurance')}
                            className={cn("w-full text-left px-3 py-2 rounded text-sm flex items-center gap-2", currentRole === 'insurance' ? "bg-white text-slate-900" : "hover:bg-white/10")}
                        >
                            <Shield className="h-4 w-4" /> Insurance View
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b flex items-center justify-between px-8">
                    <h2 className="text-xl font-semibold text-gray-800 capitalize">
                        {currentRole} Portal
                    </h2>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                            <Bell className="h-6 w-6" />
                            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold">
                            {currentRole[0].toUpperCase()}
                        </div>
                    </div>
                </header>
                <div className="p-8 overflow-auto flex-1">
                    {children}
                </div>
            </main>
        </div>
    );
}
