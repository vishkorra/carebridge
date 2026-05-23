import { useState } from 'react';
import { CheckCircle, XCircle, Clock, User, Briefcase, Shield, FileBarChart, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentVault } from '../components/DocumentVault';
import { cn } from '../lib/utils';

export function InsuranceDashboard() {
    const { request, updateStatus, addNote } = useApp();
    const [isActioning, setIsActioning] = useState(false);

    const handleApprove = () => {
        setIsActioning(true);
        setTimeout(() => {
            addNote('Insurance: Approved based on medical necessity justification.');
            updateStatus('approved');
            setIsActioning(false);
        }, 800);
    };

    const handleDeny = () => {
        setIsActioning(true);
        setTimeout(() => {
            addNote('Insurance: Denied - Request does not meet clinical criteria.');
            updateStatus('action_required_doctor');
            setIsActioning(false);
        }, 800);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2.5 text-gradient-indigo">
                        <Shield className="h-7 w-7 text-indigo-400 animate-pulse-glow" />
                        Prior Auth Review
                    </h1>
                    <p className="text-slate-400 mt-1 font-semibold text-xs">Audit medical necessity justifications and prioritize prior authorization requests.</p>
                </div>
                <div className="flex items-center gap-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl px-4 py-2.5 shadow-sm glass-card">
                    <FileBarChart className="h-4 w-4 text-indigo-400" />
                    <div>
                        <p className="text-[9px] font-extrabold text-indigo-400 uppercase tracking-widest">Review Board</p>
                        <p className="text-xs font-extrabold text-slate-200">BCBS Medical Director</p>
                    </div>
                </div>
            </div>

            {/* Claims Review Panel Card */}
            <div className="glass-panel rounded-3xl shadow-premium border border-white/5 overflow-hidden">
                {/* Panel Header */}
                <div className="p-6 border-b border-white/5 bg-gradient-to-r from-white/5 via-transparent to-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-lg shadow-indigo-500/15 animate-float shadow-glow-indigo-light">
                            {request.patientName[0]}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-xl font-extrabold text-white">{request.patientName}</h3>
                                <span className="text-[9px] bg-white/5 text-slate-400 px-2.5 py-0.5 rounded-full font-extrabold border border-white/10 tracking-wider uppercase">Member #8839201</span>
                            </div>
                            <p className="text-xs text-slate-400 font-bold mt-0.5">Plan Type: BCBS PPO Gold • Group: #BCBS-AMB-101</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">Review Status:</span>
                        <StatusBadge status={request.status} role="insurance" />
                    </div>
                </div>

                {/* Grid Content */}
                <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column - Claim Specifications & Case Notes */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Clinical Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-5 rounded-2xl border border-white/5 bg-[#121418]/40 hover:bg-[#121418]/70 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 glass-card">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                        <Briefcase className="h-3.5 w-3.5" />
                                    </div>
                                    <p className="text-[9px] text-slate-400 uppercase font-extrabold tracking-widest">Requested Item</p>
                                </div>
                                <p className="font-extrabold text-white text-sm">{request.medication}</p>
                                <p className="text-[10px] text-slate-400 font-semibold mt-1.5">Formulary Status: <span className="text-amber-400 font-bold">Tier 3 (Prior Auth Required)</span></p>
                            </div>
                            <div className="p-5 rounded-2xl border border-white/5 bg-[#121418]/40 hover:bg-[#121418]/70 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 glass-card">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                        <User className="h-3.5 w-3.5" />
                                    </div>
                                    <p className="text-[9px] text-slate-400 uppercase font-extrabold tracking-widest">Prescribing Provider</p>
                                </div>
                                <p className="font-extrabold text-white text-sm">Dr. Marcus Smith, MD</p>
                                <p className="text-[10px] text-slate-400 font-semibold mt-1.5">NPI: 1234567890 • Specialty: Endocrinology</p>
                            </div>
                        </div>

                        {/* Audit Logs / Timeline */}
                        <div className="glass-card rounded-2xl overflow-hidden border border-white/5 shadow-sm">
                            <div className="px-5 py-4 border-b border-white/5 flex items-center gap-2.5 bg-white/2">
                                <div className="p-1.5 rounded-lg bg-white/5 text-slate-400 border border-white/5">
                                    <Clock className="h-3.5 w-3.5" />
                                </div>
                                <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-300">Case Log &amp; Audit History</h4>
                                <span className="ml-auto text-[9px] bg-white/5 text-slate-400 px-2 py-0.5 rounded-full font-extrabold border border-white/10">
                                    {request.notes.length} {request.notes.length === 1 ? 'entry' : 'entries'}
                                </span>
                            </div>
                            <div className="p-5 space-y-4 max-h-72 overflow-y-auto">
                                {request.notes.length === 0 ? (
                                    <div className="text-center py-8 text-slate-500 text-xs flex flex-col items-center gap-2">
                                        <Clock className="h-8 w-8 text-slate-600" />
                                        <p className="font-bold text-slate-400">No audit log entries yet</p>
                                        <p className="text-[10px] text-slate-500">Activity will appear here as the case progresses.</p>
                                    </div>
                                ) : (
                                    request.notes.map((noteObj, idx) => {
                                        const note = noteObj.text;
                                        const timestamp = noteObj.timestamp;
                                        const isDoctor = note.startsWith('Doctor:');
                                        const isInsurance = note.startsWith('Insurance:');
                                        return (
                                            <div key={idx} className={cn(
                                                "relative pl-10 pr-4 py-3.5 rounded-2xl border text-xs leading-relaxed transition-all duration-200",
                                                isDoctor ? 'bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/15' :
                                                isInsurance ? 'bg-indigo-500/10 border-indigo-500/20 hover:bg-indigo-500/15' :
                                                'bg-white/5 border border-white/5 hover:bg-white/10'
                                            )}>
                                                {/* Avatar */}
                                                <div className={cn(
                                                    "absolute left-3 top-3.5 h-5 w-5 rounded-full flex items-center justify-center text-[8px] font-extrabold border shadow-sm",
                                                    isDoctor ? 'bg-emerald-500 border-emerald-400 text-white' :
                                                    isInsurance ? 'bg-indigo-500 border-indigo-400 text-white' :
                                                    'bg-zinc-700 border-zinc-600 text-white'
                                                )}>
                                                    {isDoctor ? 'DR' : isInsurance ? 'IN' : '·'}
                                                </div>

                                                <div className="flex items-center justify-between mb-1">
                                                    <span className={cn(
                                                        "font-extrabold text-[10px]",
                                                        isDoctor ? 'text-emerald-400' : isInsurance ? 'text-indigo-400' : 'text-slate-300'
                                                    )}>
                                                        {isDoctor ? 'Dr. Marcus Smith (Provider)' :
                                                         isInsurance ? 'BCBS Review Board' : 'System'}
                                                    </span>
                                                    <span className="text-[9px] text-slate-500 font-bold">{timestamp}</span>
                                                </div>
                                                <p className={cn(
                                                    "font-semibold leading-relaxed",
                                                    isDoctor ? 'text-emerald-300' : isInsurance ? 'text-indigo-300' : 'text-slate-400'
                                                )}>
                                                    {note.replace(/^(Doctor:|Insurance:)\s*/, '')}
                                                </p>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        {/* Claims Actions */}
                        {request.status === 'pending_insurance' && (
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 mb-1">
                                    <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                                    <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Utilization Review Decision</p>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <button
                                        onClick={handleApprove}
                                        disabled={isActioning}
                                        className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-3.5 rounded-xl disabled:opacity-50 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] hover:-translate-y-0.5 border border-emerald-500/30"
                                    >
                                        <CheckCircle className="h-4.5 w-4.5" />
                                        {isActioning ? 'Processing Approval...' : 'Approve Prior Auth'}
                                    </button>
                                    <button
                                        onClick={handleDeny}
                                        disabled={isActioning}
                                        className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-400/40 px-5 py-3.5 rounded-xl disabled:opacity-50 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-sm hover:shadow-glow-red-light transition-all active:scale-[0.98] hover:-translate-y-0.5"
                                    >
                                        <XCircle className="h-4.5 w-4.5" />
                                        {isActioning ? 'Processing Denial...' : 'Deny Prior Auth'}
                                    </button>
                                </div>
                                <p className="text-[10px] text-slate-500 font-semibold leading-relaxed pt-1">
                                    * Decisions are logged to the audit history and immediately notify the prescribing provider and patient.
                                </p>
                            </div>
                        )}

                        {/* Approved state confirmation */}
                        {request.status === 'approved' && (
                            <div className="p-5 bg-[#121418] border border-emerald-500/25 rounded-2xl flex items-center gap-4 shadow-sm">
                                <div className="h-12 w-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 shrink-0">
                                    <CheckCircle className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="font-extrabold text-emerald-200 text-sm">Prior Authorization Approved</p>
                                    <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">This claim has been authorized. The pharmacy has been notified to release the prescription.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Document Vault */}
                    <div className="lg:col-span-4 space-y-6">
                        <DocumentVault />
                        <div className="p-5 glass-card border border-white/5 rounded-2xl shadow-sm">
                            <h5 className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                                <Shield className="h-3.5 w-3.5 text-indigo-400" />
                                Audit Criteria
                            </h5>
                            <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                                Review provider-submitted clinical records, lab sheets, and formulary exemptions here.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
