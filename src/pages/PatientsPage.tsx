import { useState } from 'react';
import { Users, Search, MoreHorizontal, UserPlus, Filter, ShieldCheck, ShieldAlert, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export function PatientsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [toastMessage, setToastMessage] = useState('');

    const triggerToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 3500);
    };

    const patients = [
        { id: 'P-101', name: 'Sarah Connor', dob: '1984-05-12', status: 'Active', lastVisit: '2024-11-20', plan: 'BCBS PPO' },
        { id: 'P-102', name: 'John Doe', dob: '1980-08-15', status: 'Active', lastVisit: '2024-10-05', plan: 'BCBS PPO' },
        { id: 'P-103', name: 'Jane Smith', dob: '1992-02-28', status: 'Inactive', lastVisit: '2023-12-12', plan: 'Cigna POS' },
    ];

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const avatarColors = ['from-blue-500 to-indigo-600', 'from-emerald-500 to-teal-600', 'from-slate-500 to-zinc-600'];

    return (
        <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300 relative">
            {/* Custom Toast Alert */}
            {toastMessage && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#121418] border border-orange-500/30 text-white px-4 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <Sparkles className="h-4 w-4 text-[#ff5a1f] shrink-0 animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider">{toastMessage}</span>
                </div>
            )}

            {/* Header section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gradient-blue flex items-center gap-2.5">
                        <Users className="h-7 w-7 text-blue-400" />
                        Patient Directory
                    </h1>
                    <p className="text-slate-450 mt-1 font-semibold text-xs">Access medical history files, track insurance credentials, and audit clinical compliance.</p>
                </div>
                <button 
                    onClick={() => triggerToast("Patient registration flow is not configured in this demo.")}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/10 transition-all active:scale-[0.98] hover:-translate-y-0.5">
                    <UserPlus className="h-4 w-4" />
                    Register Patient
                </button>
            </div>

            {/* Stats Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="glass-card p-5 rounded-2xl border border-white/5 shadow-sm flex items-center justify-between hover:-translate-y-0.5 transition-all duration-300">
                    <div>
                        <p className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest">Active Panel</p>
                        <p className="text-2xl font-extrabold text-white mt-1">3 Patients</p>
                    </div>
                    <div className="h-11 w-11 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 shadow-inner">
                        <Users className="h-5 w-5" />
                    </div>
                </div>
                <div className="glass-card p-5 rounded-2xl border border-white/5 shadow-sm flex items-center justify-between hover:-translate-y-0.5 transition-all duration-300">
                    <div>
                        <p className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest">Prior Auths Pending</p>
                        <p className="text-2xl font-extrabold text-white mt-1">1 Request</p>
                    </div>
                    <div className="h-11 w-11 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 shadow-inner">
                        <ShieldAlert className="h-5 w-5" />
                    </div>
                </div>
                <div className="glass-card p-5 rounded-2xl border border-white/5 shadow-sm flex items-center justify-between hover:-translate-y-0.5 transition-all duration-300">
                    <div>
                        <p className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest">Compliance Rate</p>
                        <p className="text-2xl font-extrabold text-white mt-1">66% Met</p>
                    </div>
                    <div className="h-11 w-11 rounded-2xl bg-blue-500/10 text-blue-450 flex items-center justify-center border border-blue-500/20 shadow-inner">
                        <ShieldCheck className="h-5 w-5" />
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center glass-panel p-4 rounded-2xl border border-white/5 shadow-sm">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search patient name, ID, or plan..."
                        className="pl-10 pr-4 premium-input w-full placeholder:text-slate-550 placeholder:font-semibold"
                    />
                </div>
                <button 
                    onClick={() => triggerToast("Filters are pre-configured. Use search for real-time lookup.")}
                    className="w-full sm:w-auto px-4 py-2.5 border border-white/10 hover:bg-white/5 hover:shadow-sm rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 text-slate-200 bg-[#121418]/60 transition-all">
                    <Filter className="h-3.5 w-3.5 text-slate-400" />
                    Filter Catalog
                </button>
            </div>

            {/* Table */}
            <div className="glass-panel rounded-3xl border border-white/5 shadow-premium-dark overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#121418]/40 border-b border-white/5">
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Patient Name</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Identifier</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Birth Date</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Payer Coverage</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Last Encounter</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredPatients.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-xs font-semibold text-slate-500">
                                        No patients match your search query.
                                    </td>
                                </tr>
                            ) : (
                                filteredPatients.map((patient, i) => {
                                    const isSarah = patient.id === 'P-101';
                                    return (
                                        <tr key={patient.id} className="hover:bg-white/2 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={cn(
                                                        "h-9 w-9 rounded-xl text-white font-extrabold flex items-center justify-center text-xs shadow-sm bg-gradient-to-br",
                                                        avatarColors[i % avatarColors.length]
                                                    )}>
                                                        {patient.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <span className="font-extrabold text-white text-xs group-hover:text-emerald-400 transition-colors">{patient.name}</span>
                                                        {isSarah && <span className="block text-[9px] text-emerald-450 font-extrabold uppercase mt-0.5 tracking-wider">Active Case File</span>}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-slate-400 text-xs font-mono font-bold">{patient.id}</td>
                                            <td className="px-6 py-4 text-slate-400 text-xs font-semibold">{patient.dob}</td>
                                            <td className="px-6 py-4 text-slate-300 text-xs font-semibold">{patient.plan}</td>
                                            <td className="px-6 py-4">
                                                <span className={cn(
                                                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase border tracking-wider",
                                                    patient.status === 'Active'
                                                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                        : "bg-white/5 text-slate-450 border-white/5"
                                                )}>
                                                    <span className={cn("h-1.5 w-1.5 rounded-full", patient.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-500')} />
                                                    {patient.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-400 text-xs font-semibold">{patient.lastVisit}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-450 hover:text-white p-1.5 hover:bg-white/5 rounded-lg transition-all">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
