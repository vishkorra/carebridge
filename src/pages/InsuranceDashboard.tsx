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
                        <Shield className="h-7 w-7 text-indigo-500 animate-pulse-glow" />
                        Claims Review
                    </h1>
                    <p className="text-slate-500 mt-1 font-semibold text-xs">Audit active claims and prioritize prior authorization requests.</p>
                </div>
                <div className="flex items-center gap-2.5 bg-indigo-50/60 border border-indigo-200/50 rounded-2xl px-4 py-2.5 shadow-sm glass-card-light">
                    <FileBarChart className="h-4 w-4 text-indigo-500" />
                    <div>
                        <p className="text-[9px] font-extrabold text-indigo-700 uppercase tracking-widest">Review Board</p>
                        <p className="text-xs font-extrabold text-slate-800">BCBS Medical Director</p>
                    </div>
                </div>
            </div>

            {/* Claims Review Panel Card */}
            <div className="glass-panel-light rounded-3xl shadow-premium border border-slate-200/50 overflow-hidden">
                {/* Panel Header */}
                <div className="p-6 border-b border-slate-200/50 bg-gradient-to-r from-indigo-50/20 via-white/10 to-slate-50/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-lg shadow-indigo-500/15 animate-float shadow-glow-indigo-light">
                            {request.patientName[0]}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-xl font-extrabold text-slate-800">{request.patientName}</h3>
                                <span className="text-[9px] bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-extrabold border border-slate-200/80 tracking-wider uppercase">Member #8839201</span>
                            </div>
                            <p className="text-xs text-slate-400 font-bold mt-0.5">Plan Type: BCBS PPO Gold • Group: #BCBS-AMB-101</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">Review Status:</span>
                        <StatusBadge status={request.status} />
                    </div>
                </div>

                {/* Grid Content */}
                <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column - Claim Specifications & Case Notes */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Clinical Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-5 rounded-2xl border border-slate-200/55 bg-white/40 hover:bg-white/90 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 glass-card-light">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-500 border border-indigo-100">
                                        <Briefcase className="h-3.5 w-3.5" />
                                    </div>
                                    <p className="text-[9px] text-slate-400 uppercase font-extrabold tracking-widest">Requested Item</p>
                                </div>
                                <p className="font-extrabold text-slate-800 text-sm">{request.medication}</p>
                                <p className="text-[10px] text-slate-450 font-semibold mt-1.5">Formulary Status: <span className="text-amber-700 font-bold">Tier 3 (Prior Auth Required)</span></p>
                            </div>
                            <div className="p-5 rounded-2xl border border-slate-200/55 bg-white/40 hover:bg-white/90 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 glass-card-light">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-500 border border-indigo-100">
                                        <User className="h-3.5 w-3.5" />
                                    </div>
                                    <p className="text-[9px] text-slate-400 uppercase font-extrabold tracking-widest">Prescribing Provider</p>
                                </div>
                                <p className="font-extrabold text-slate-800 text-sm">Dr. Marcus Smith, MD</p>
                                <p className="text-[10px] text-slate-450 font-semibold mt-1.5">NPI: 1234567890 • Specialty: Endocrinology</p>
                            </div>
                        </div>

                        {/* Audit Logs / Timeline */}
                        <div className="glass-card-light rounded-2xl overflow-hidden border border-slate-200/55 shadow-sm">
                            <div className="px-5 py-4 border-b border-slate-200/50 flex items-center gap-2.5 bg-gradient-to-r from-slate-50/60 to-white/30">
                                <div className="p-1.5 rounded-lg bg-slate-100 text-slate-500 border border-slate-200/50">
                                    <Clock className="h-3.5 w-3.5" />
                                </div>
                                <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-600">Case Log &amp; Audit History</h4>
                                <span className="ml-auto text-[9px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-extrabold border border-slate-200/60">
                                    {request.notes.length} {request.notes.length === 1 ? 'entry' : 'entries'}
                                </span>
                            </div>
                            <div className="p-5 space-y-4 max-h-72 overflow-y-auto">
                                {request.notes.length === 0 ? (
                                    <div className="text-center py-8 text-slate-400 text-xs flex flex-col items-center gap-2">
                                        <Clock className="h-8 w-8 text-slate-200" />
                                        <p className="font-bold text-slate-500">No audit log entries yet</p>
                                        <p className="text-[10px] text-slate-400">Activity will appear here as the case progresses.</p>
                                    </div>
                                ) : (
                                    request.notes.map((note, idx) => {
                                        const isDoctor = note.startsWith('Doctor:');
                                        const isInsurance = note.startsWith('Insurance:');
                                        return (
                                            <div key={idx} className={cn(
                                                "relative pl-10 pr-4 py-3.5 rounded-2xl border text-xs leading-relaxed transition-all duration-200",
                                                isDoctor ? 'bg-emerald-50/50 border-emerald-100/80 hover:bg-emerald-50/80' :
                                                isInsurance ? 'bg-indigo-50/50 border-indigo-100/80 hover:bg-indigo-50/80' :
                                                'bg-slate-50/50 border-slate-200/55 hover:bg-slate-50/80'
                                            )}>
                                                {/* Avatar */}
                                                <div className={cn(
                                                    "absolute left-3 top-3.5 h-5 w-5 rounded-full flex items-center justify-center text-[8px] font-extrabold border shadow-sm",
                                                    isDoctor ? 'bg-emerald-500 border-emerald-400 text-white' :
                                                    isInsurance ? 'bg-indigo-500 border-indigo-400 text-white' :
                                                    'bg-slate-400 border-slate-300 text-white'
                                                )}>
                                                    {isDoctor ? 'DR' : isInsurance ? 'IN' : '·'}
                                                </div>

                                                <div className="flex items-center justify-between mb-1">
                                                    <span className={cn(
                                                        "font-extrabold text-[10px]",
                                                        isDoctor ? 'text-emerald-800' : isInsurance ? 'text-indigo-800' : 'text-slate-700'
                                                    )}>
                                                        {isDoctor ? 'Dr. Marcus Smith (Provider)' :
                                                         isInsurance ? 'BCBS Medical Director' : 'System'}
                                                    </span>
                                                    <span className="text-[9px] text-slate-400 font-bold">10:42 AM</span>
                                                </div>
                                                <p className={cn(
                                                    "font-semibold leading-relaxed",
                                                    isDoctor ? 'text-emerald-700' : isInsurance ? 'text-indigo-700' : 'text-slate-600'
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
                                        className="flex-1 bg-white hover:bg-red-50 text-red-700 border border-red-200/80 hover:border-red-300 px-5 py-3.5 rounded-xl disabled:opacity-50 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-sm hover:shadow-glow-red-light transition-all active:scale-[0.98] hover:-translate-y-0.5"
                                    >
                                        <XCircle className="h-4.5 w-4.5" />
                                        {isActioning ? 'Processing Denial...' : 'Deny Prior Auth'}
                                    </button>
                                </div>
                                <p className="text-[10px] text-slate-400 font-semibold leading-relaxed pt-1">
                                    * Decisions are logged to the audit history and immediately notify the prescribing provider and patient.
                                </p>
                            </div>
                        )}

                        {/* Approved state confirmation */}
                        {request.status === 'approved' && (
                            <div className="p-5 bg-gradient-to-br from-emerald-50/60 to-teal-50/20 rounded-2xl border border-emerald-200/60 flex items-center gap-4 shadow-sm">
                                <div className="h-12 w-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 shrink-0">
                                    <CheckCircle className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="font-extrabold text-emerald-900 text-sm">Prior Authorization Approved</p>
                                    <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">This claim has been authorized. The pharmacy has been notified to release the prescription.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Document Vault */}
                    <div className="lg:col-span-4 space-y-6">
                        <DocumentVault />
                        <div className="p-5 bg-gradient-to-br from-indigo-50/40 to-violet-50/20 rounded-2xl border border-indigo-100/60 shadow-sm glass-card-light">
                            <h5 className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                                <Shield className="h-3.5 w-3.5 text-indigo-500" />
                                Audit Criteria
                            </h5>
                            <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                                Clinical documentation uploaded by the prescribing provider is available in the vault above. Review lab work and formulary exception forms before making an authorization decision.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
