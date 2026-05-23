import { AlertCircle, CheckCircle, Clock, Pill, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentVault } from '../components/DocumentVault';
import { cn } from '../lib/utils';

export function PatientDashboard() {
    const { request } = useApp();

    const stats = [
        { 
            label: 'Active Prescriptions', 
            value: '1', 
            icon: Pill, 
            wrapperClass: 'bg-[#ff5a1f] text-white border-[#ff5a1f]/20 hover:shadow-[#ff5a1f]/10 shadow-lg relative overflow-hidden',
            iconColor: 'text-white bg-white/10 border border-white/10 shadow-inner',
            isSpecial: true
        },
        { 
            label: 'Action Required', 
            value: request.status === 'denied_initial' ? '1' : '0', 
            icon: AlertCircle, 
            wrapperClass: request.status === 'denied_initial' 
                ? 'bg-gradient-to-br from-red-500/10 via-zinc-900/40 to-red-500/5 border-red-500/30 hover:border-red-400 hover:shadow-glow-red-light' 
                : 'glass-card border-white/5 hover:border-white/10',
            iconColor: request.status === 'denied_initial' ? 'text-red-400 bg-red-500/15 border border-red-500/20 animate-pulse' : 'text-slate-500 bg-white/5 border border-white/5'
        },
        { 
            label: 'Approved Requests', 
            value: request.status === 'approved' ? '1' : '0', 
            icon: ShieldCheck, 
            wrapperClass: request.status === 'approved' 
                ? 'bg-gradient-to-br from-emerald-500/10 via-zinc-900/40 to-emerald-500/5 border-emerald-500/30 hover:border-emerald-400 hover:shadow-glow-emerald-light' 
                : 'glass-card border-white/5 hover:border-white/10',
            iconColor: request.status === 'approved' ? 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/20' : 'text-slate-500 bg-white/5 border border-white/5'
        }
    ];

    return (
        <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gradient-gold">Prescription Dashboard</h1>
                    <p className="text-slate-400 mt-1 font-semibold text-xs">Track pharmacy coverage approvals and upload medical justifications.</p>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className={cn(
                        "p-6 rounded-2xl border flex items-center justify-between transition-all duration-300 hover:-translate-y-0.5",
                        stat.isSpecial ? stat.wrapperClass : cn("glass-card", stat.wrapperClass)
                    )}>
                        <div className="z-10">
                            <p className={cn("text-[9px] font-extrabold uppercase tracking-widest", stat.isSpecial ? "text-white/80" : "text-slate-400")}>{stat.label}</p>
                            <p className={cn("text-3xl font-extrabold mt-1", stat.isSpecial ? "text-white" : "text-white")}>{stat.value}</p>
                        </div>
                        {stat.isSpecial && (
                            <svg className="w-20 h-10 text-white/20 absolute bottom-3 right-16 pointer-events-none" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M0 15 h30 l3 -8 l3 18 l4 -22 l3 15 h5 l2 -6 l2 6 h20" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        )}
                        <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center shadow-inner z-10", stat.iconColor)}>
                            <stat.icon className="h-5.5 w-5.5" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Active Request Card */}
            <div className="glass-panel rounded-3xl shadow-premium border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 bg-gradient-to-r from-white/3 via-transparent to-white/3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex gap-4 items-center">
                        <div className="h-14 w-14 bg-gradient-to-br from-[#ff5a1f] to-orange-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#ff5a1f]/15 animate-float shadow-glow-amber-light">
                            <Pill className="h-6.5 w-6.5" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-extrabold text-white">{request.medication}</h3>
                                <span className="text-[10px] bg-white/5 text-slate-400 px-2 py-0.5 rounded-full font-mono border border-white/10 font-bold">{request.id}</span>
                            </div>
                            <p className="text-xs font-bold text-slate-400 mt-0.5">Prescribed by Dr. Marcus Smith • Refills: 3</p>
                        </div>
                    </div>
                    <StatusBadge status={request.status} />
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Timeline / Status Info */}
                    <div className="lg:col-span-3 space-y-6">
                        <h4 className="font-extrabold text-slate-400 text-[10px] flex items-center gap-2 tracking-widest uppercase">
                            <Clock className="h-4 w-4 text-[#ff5a1f]" />
                            Request Timeline
                        </h4>

                        <div className="relative ml-3 space-y-8 pl-8 pb-2">
                            {/* Dotted path vertical line */}
                            <div className="absolute left-0 top-2.5 bottom-2.5 w-[1px] timeline-dotted-line pointer-events-none" />

                            {/* Step 1: Pharmacy */}
                            <div className="relative">
                                <div className="absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full bg-red-500 border-4 border-[#0b0c0e] shadow-md shadow-red-500/20 flex items-center justify-center">
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">Pharmacy Claim Rejected</p>
                                    <p className="text-[10px] text-slate-500 mt-0.5 font-semibold">May 21, 2026 • 11:24 AM</p>
                                    <div className="mt-2.5 p-3.5 bg-red-500/10 text-red-400 text-[11px] rounded-xl border border-red-500/20 font-semibold shadow-sm leading-normal">
                                        Pharmacy System rejection code 70: Brand medication Janumet requires prior authorization from insurance before coverage.
                                    </div>
                                </div>
                            </div>

                            {/* Step 2: Doctor */}
                            <div className="relative">
                                <div className={cn(
                                    "absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full border-4 border-[#0b0c0e] shadow-md flex items-center justify-center transition-all duration-500",
                                    ['action_required_doctor', 'pending_insurance', 'approved'].includes(request.status)
                                        ? 'bg-blue-500 shadow-blue-500/20'
                                        : 'bg-zinc-800 shadow-sm'
                                    )}>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className={cn(
                                        "text-xs font-bold",
                                        ['action_required_doctor', 'pending_insurance', 'approved'].includes(request.status) ? 'text-white' : 'text-slate-500'
                                    )}>
                                        Doctor Documentation Justification
                                    </p>
                                    <p className="text-[10px] text-slate-500 mt-0.5 font-semibold">Step Status: {
                                        request.status === 'denied_initial' ? 'Pending Justification' : 
                                        request.status === 'action_required_doctor' ? 'Awaiting Doctor' : 'Justification Submitted'
                                    }</p>
                                    {request.status === 'denied_initial' && (
                                        <div className="mt-2.5 p-4 bg-amber-500/10 text-amber-400 text-[11px] rounded-xl border border-amber-500/25 flex gap-2.5 items-start font-semibold shadow-sm leading-normal">
                                            <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5 animate-pulse" />
                                            <span>
                                                <strong>Action Required:</strong> Your doctor must submit clinical justifications (such as metformin trial history) before insurance will review the claim.
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Step 3: Insurance */}
                            <div className="relative">
                                <div className={cn(
                                    "absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full border-4 border-[#0b0c0e] shadow-md flex items-center justify-center transition-all duration-500",
                                    ['pending_insurance', 'approved'].includes(request.status)
                                        ? 'bg-[#ff5a1f] shadow-[#ff5a1f]/20'
                                        : 'bg-zinc-800 shadow-sm'
                                    )}>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className={cn(
                                        "text-xs font-bold",
                                        ['pending_insurance', 'approved'].includes(request.status) ? 'text-white' : 'text-slate-500'
                                    )}>
                                        Insurance Payer Clinical Review
                                    </p>
                                    {request.status === 'pending_insurance' && (
                                        <div className="mt-2.5 p-3.5 bg-blue-500/10 text-blue-400 text-[11px] rounded-xl border border-blue-500/20 font-semibold shadow-sm leading-normal">
                                            Case ID: {request.id}. The insurance utilization review team has received the medical necessity justification and is assessing the case.
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Step 4: Approval */}
                            <div className="relative">
                                <div className={cn(
                                    "absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full border-4 border-[#0b0c0e] shadow-md flex items-center justify-center transition-all duration-500",
                                    request.status === 'approved'
                                        ? 'bg-emerald-500 shadow-emerald-500/20'
                                        : 'bg-zinc-800 shadow-sm'
                                    )}>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className={cn(
                                        "text-xs font-bold",
                                        request.status === 'approved' ? 'text-white' : 'text-slate-500'
                                    )}>
                                        Prescription Coverage Approved
                                    </p>
                                    {request.status === 'approved' && (
                                        <div className="mt-2.5 p-4 bg-emerald-500/10 text-emerald-400 text-[11px] rounded-xl border border-emerald-500/25 flex gap-2.5 items-start font-semibold shadow-sm leading-normal">
                                            <CheckCircle className="h-4.5 w-4.5 shrink-0 text-emerald-400 mt-0.5" />
                                            <div>
                                                <p className="font-extrabold text-emerald-250">Prior Authorization Approved!</p>
                                                <p className="text-emerald-400/80 mt-0.5">Insurance covers this prescription. The drug has been released for pickup at your local CVS Pharmacy.</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Document Vault Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <DocumentVault readOnly={true} />
                    </div>
                </div>
            </div>
        </div>
    );
}
