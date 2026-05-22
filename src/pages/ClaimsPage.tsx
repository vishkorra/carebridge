import { useState } from 'react';
import { AlertCircle, ArrowRight, Filter, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export function ClaimsPage() {
    const { request } = useApp();
    const [searchTerm, setSearchTerm] = useState('');

    const claims = [
        request,
        {
            id: 'CLM-2024-882',
            patientName: 'Michael Scott',
            medication: 'Physical Therapy',
            status: 'approved',
            date: '2024-11-18',
        },
        {
            id: 'CLM-2024-883',
            patientName: 'Pam Beesly',
            medication: 'Prenatal Vitamins',
            status: 'pending_insurance',
            date: '2024-11-19',
        }
    ];

    const filteredClaims = claims.filter(c =>
        c.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.medication.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gradient-indigo flex items-center gap-2.5">
                    <AlertCircle className="h-7 w-7 text-indigo-500" />
                    Claims Ledger
                </h1>
                <p className="text-slate-500 mt-1 font-semibold text-xs">Audit clinical justifications, assess formulary tiers, and sign insurance coverage authorizations.</p>
            </div>

            {/* Filter ledger search */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center glass-panel-light p-4 rounded-2xl border border-slate-200/50 shadow-sm">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search claim, patient, or medication..."
                        className="pl-10 pr-4 premium-input w-full placeholder:text-slate-300 placeholder:font-normal"
                    />
                </div>
                <button className="w-full sm:w-auto px-4 py-2.5 border border-slate-200/80 hover:bg-white hover:shadow-sm text-slate-600 hover:text-indigo-600 bg-white/60 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all">
                    <Filter className="h-3.5 w-3.5 text-indigo-400" />
                    Filter Ledger
                </button>
            </div>

            {/* Ledger Table */}
            <div className="glass-panel-light rounded-3xl border border-slate-200/50 shadow-premium overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gradient-to-r from-slate-50/60 to-white/20 border-b border-slate-200/50">
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Claim Identifier</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Patient Name</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Service Description</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Filing Date</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Auditing Status</th>
                                <th className="px-6 py-4 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest text-right">Audit Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredClaims.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-xs font-semibold text-slate-400">
                                        No active claims match your filters.
                                    </td>
                                </tr>
                            ) : (
                                filteredClaims.map((claim: { id: string; patientName: string; medication: string; status: string; date?: string }) => {
                                    const isApproved = claim.status === 'approved';
                                    const isPending = claim.status === 'pending_insurance';
                                    
                                    return (
                                        <tr key={claim.id} className="hover:bg-slate-50/40 transition-colors group">
                                            <td className="px-6 py-4 text-xs font-mono text-slate-400 font-semibold">{claim.id}</td>
                                            <td className="px-6 py-4 font-bold text-slate-800 text-xs sm:text-sm">{claim.patientName}</td>
                                            <td className="px-6 py-4 text-xs font-semibold text-slate-700">{claim.medication}</td>
                                            <td className="px-6 py-4 text-xs font-semibold text-slate-500">{claim.date || 'May 21, 2026'}</td>
                                            <td className="px-6 py-4">
                                                <span className={cn(
                                                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase border tracking-wider",
                                                    isApproved ? "bg-emerald-50 text-emerald-700 border-emerald-200/60" :
                                                    isPending ? "bg-blue-50 text-blue-700 border-blue-200/60" :
                                                    "bg-red-50 text-red-700 border-red-200/60"
                                                )}>
                                                    <span className={cn(
                                                        "h-1.5 w-1.5 rounded-full",
                                                        isApproved ? 'bg-emerald-500' : isPending ? 'bg-blue-500 animate-pulse' : 'bg-red-500'
                                                    )} />
                                                    {claim.status.replace(/_/g, ' ')}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <Link 
                                                    to="/" 
                                                    className="inline-flex items-center gap-1 bg-white border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-600 text-slate-700 rounded-xl px-3 py-1.5 font-bold text-xs shadow-sm transition-all duration-300 active:scale-95"
                                                >
                                                    Audit Case
                                                    <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                                                </Link>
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
