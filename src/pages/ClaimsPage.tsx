import { useState } from 'react';
import { AlertCircle, ArrowRight, Filter, Search, Sparkles } from 'lucide-react';
import { useApp, type RequestStatus } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../components/StatusBadge';

export function ClaimsPage() {
    const { request } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [toastMessage, setToastMessage] = useState('');

    const triggerToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 3500);
    };

    const claims = [
        {
            id: request.id,
            patientName: request.patientName,
            medication: request.medication,
            status: request.status,
            date: '2026-05-21', // Aligned Sarah date C-2
        },
        {
            id: 'CLM-2026-882', // Updated to 2026 C-2
            patientName: 'Michael Scott',
            medication: 'Physical Therapy (Service)', // Typed correctly C-1
            status: 'approved',
            date: '2026-05-18', // Aligned to 2026 C-2
        },
        {
            id: 'CLM-2026-883', // Updated to 2026 C-2
            patientName: 'Pam Beesly',
            medication: 'Prenatal Vitamins',
            status: 'pending_insurance',
            date: '2026-05-19', // Aligned to 2026 C-2
        }
    ];

    const filteredClaims = claims.filter(c =>
        c.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.medication.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300 relative">
            {/* Custom Toast Alert */}
            {toastMessage && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#121418] border border-orange-500/30 text-white px-4 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <Sparkles className="h-4 w-4 text-[#ff5a1f] shrink-0 animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider">{toastMessage}</span>
                </div>
            )}

            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gradient-indigo flex items-center gap-2.5">
                    <AlertCircle className="h-7 w-7 text-indigo-400" />
                    Claims Ledger
                </h1>
                <p className="text-slate-450 mt-1 font-semibold text-xs">Audit clinical justifications, assess formulary tiers, and sign insurance coverage authorizations.</p>
            </div>

            {/* Filter ledger search */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center glass-panel p-4 rounded-2xl border border-white/5 shadow-sm">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search claim, patient, or medication..."
                        className="pl-10 pr-4 premium-input w-full placeholder:text-slate-550 placeholder:font-semibold"
                    />
                </div>
                <button 
                    onClick={() => triggerToast("Filters are pre-configured. Use search for real-time lookup.")} // C-4 fixed
                    className="w-full sm:w-auto px-4 py-2.5 border border-white/10 hover:bg-white/5 hover:shadow-sm text-slate-200 hover:text-indigo-400 bg-[#121418]/60 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                    <Filter className="h-3.5 w-3.5 text-indigo-400" />
                    Filter Ledger
                </button>
            </div>

            {/* Ledger Table */}
            <div className="glass-panel rounded-3xl border border-white/5 shadow-premium-dark overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#121418]/40 border-b border-white/5">
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Claim Identifier</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Patient Name</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Service Description</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Filing Date</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Auditing Status</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest text-right">Audit Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredClaims.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-xs font-semibold text-slate-500">
                                        No active claims match your filters.
                                    </td>
                                </tr>
                            ) : (
                                filteredClaims.map((claim) => {
                                    const isActiveCase = claim.id === request.id;
                                    return (
                                        <tr key={claim.id} className="hover:bg-white/2 transition-colors group">
                                            <td className="px-6 py-4 text-xs font-mono text-slate-400 font-semibold">{claim.id}</td>
                                            <td className="px-6 py-4 font-bold text-white text-xs sm:text-sm">{claim.patientName}</td>
                                            <td className="px-6 py-4 text-xs font-semibold text-slate-300">{claim.medication}</td>
                                            <td className="px-6 py-4 text-xs font-semibold text-slate-400">{claim.date}</td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={claim.status as RequestStatus} role="insurance" />
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {isActiveCase ? (
                                                    <Link 
                                                        to="/" 
                                                        className="inline-flex items-center gap-1 bg-white/5 border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-400 text-slate-200 rounded-xl px-3 py-1.5 font-bold text-xs shadow-sm transition-all duration-300 active:scale-95"
                                                    >
                                                        Audit Case
                                                        <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                                                    </Link>
                                                ) : (
                                                    <button 
                                                        onClick={() => triggerToast(`Case auditing is only configured for Sarah Connor (${request.id}) in this demo.`)} // C-3 fixed
                                                        className="inline-flex items-center gap-1 bg-white/5 border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-400 text-slate-200 rounded-xl px-3 py-1.5 font-bold text-xs shadow-sm transition-all duration-300 active:scale-95 cursor-pointer text-xs"
                                                    >
                                                        Audit Case
                                                        <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                                                    </button>
                                                )}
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
