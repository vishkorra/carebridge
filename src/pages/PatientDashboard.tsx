import { AlertCircle, CheckCircle, Clock, Pill, ShieldCheck, HelpCircle } from 'lucide-react';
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
            wrapperClass: 'bg-gradient-to-br from-blue-50/50 via-white/40 to-indigo-50/20 border-blue-200/50 hover:border-blue-300 hover:shadow-glow-blue-light',
            iconColor: 'text-blue-600 bg-blue-50 border border-blue-100/60 shadow-sm'
        },
        { 
            label: 'Action Required', 
            value: request.status === 'denied_initial' ? '1' : '0', 
            icon: AlertCircle, 
            wrapperClass: request.status === 'denied_initial' 
                ? 'bg-gradient-to-br from-red-50/60 via-white/40 to-orange-50/20 border-red-200/60 hover:border-red-300 hover:shadow-glow-red-light' 
                : 'glass-card-light border-slate-200/60 hover:border-slate-300',
            iconColor: request.status === 'denied_initial' ? 'text-red-600 bg-red-50 border border-red-100 animate-pulse' : 'text-slate-400 bg-slate-50 border border-slate-100/60'
        },
        { 
            label: 'Approved Requests', 
            value: request.status === 'approved' ? '1' : '0', 
            icon: ShieldCheck, 
            wrapperClass: request.status === 'approved' 
                ? 'bg-gradient-to-br from-emerald-50/60 via-white/40 to-teal-50/20 border-emerald-200/60 hover:border-emerald-300 hover:shadow-glow-emerald-light' 
                : 'glass-card-light border-slate-200/60 hover:border-slate-300',
            iconColor: request.status === 'approved' ? 'text-emerald-600 bg-emerald-50 border border-emerald-100/60' : 'text-slate-400 bg-slate-50 border border-slate-100/60'
        }
    ];

    return (
        <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight text-gradient-blue">Prescription Dashboard</h1>
                    <p className="text-slate-500 mt-1 font-semibold text-xs">Track pharmacy coverage approvals and upload medical justifications.</p>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className={cn(
                        "p-6 rounded-2xl border flex items-center justify-between transition-all duration-300 hover:-translate-y-0.5 glass-card-light",
                        stat.wrapperClass
                    )}>
                        <div>
                            <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-3xl font-extrabold text-slate-850 mt-1">{stat.value}</p>
                        </div>
                        <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center shadow-inner", stat.iconColor)}>
                            <stat.icon className="h-5.5 w-5.5" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Active Request Card */}
            <div className="glass-panel-light rounded-3xl shadow-premium border border-slate-200/50 overflow-hidden">
                <div className="p-6 border-b border-slate-200/50 bg-gradient-to-r from-slate-50/40 via-white/10 to-slate-50/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex gap-4 items-center">
                        <div className="h-14 w-14 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/15 animate-float shadow-glow-blue-light">
                            <Pill className="h-6.5 w-6.5" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-extrabold text-slate-800">{request.medication}</h3>
                                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-mono border border-slate-200/60 font-bold">{request.id}</span>
                            </div>
                            <p className="text-xs font-bold text-slate-400 mt-0.5">Prescribed by Dr. Marcus Smith • Refills: 3</p>
                        </div>
                    </div>
                    <StatusBadge status={request.status} />
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Timeline / Status Info */}
                    <div className="lg:col-span-3 space-y-6">
                        <h4 className="font-extrabold text-slate-500 text-[10px] flex items-center gap-2 tracking-widest uppercase">
                            <Clock className="h-4 w-4 text-slate-400" />
                            Request Timeline
                        </h4>

                        <div className="relative ml-3 space-y-8 pl-8 pb-2">
                            {/* Dotted path vertical line */}
                            <div className="absolute left-0 top-2.5 bottom-2.5 w-[1px] timeline-dotted-line pointer-events-none" />

                            {/* Step 1: Pharmacy */}
                            <div className="relative">
                                <div className="absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full bg-red-500 border-4 border-white shadow-md shadow-red-500/20 flex items-center justify-center">
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-800">Pharmacy Claim Rejected</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">May 21, 2026 • 11:24 AM</p>
                                    <div className="mt-2.5 p-3.5 bg-red-50/70 text-red-800 text-[11px] rounded-xl border border-red-100/60 font-semibold shadow-sm leading-normal">
                                        Pharmacy System rejection code 70: Brand medication Janumet requires prior authorization from insurance before coverage.
                                    </div>
                                </div>
                            </div>

                            {/* Step 2: Doctor */}
                            <div className="relative">
                                <div className={cn(
                                    "absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full border-4 border-white shadow-md flex items-center justify-center transition-all duration-500",
                                    ['action_required_doctor', 'pending_insurance', 'approved'].includes(request.status)
                                        ? 'bg-blue-500 shadow-blue-500/20'
                                        : 'bg-slate-200 shadow-sm'
                                    )}>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className={cn(
                                        "text-xs font-bold",
                                        ['action_required_doctor', 'pending_insurance', 'approved'].includes(request.status) ? 'text-slate-800' : 'text-slate-400'
                                    )}>
                                        Doctor Documentation Justification
                                    </p>
                                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">Step Status: {
                                        request.status === 'denied_initial' ? 'Pending Justification' : 
                                        request.status === 'action_required_doctor' ? 'Awaiting Doctor' : 'Justification Submitted'
                                    }</p>
                                    {request.status === 'denied_initial' && (
                                        <div className="mt-2.5 p-4 bg-amber-50/75 text-amber-850 text-[11px] rounded-xl border border-amber-100 flex gap-2.5 items-start font-semibold shadow-sm leading-normal">
                                            <AlertCircle className="h-4 w-4 shrink-0 text-amber-500 mt-0.5 animate-pulse" />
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
                                    "absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full border-4 border-white shadow-md flex items-center justify-center transition-all duration-500",
                                    ['pending_insurance', 'approved'].includes(request.status)
                                        ? 'bg-indigo-500 shadow-indigo-500/20'
                                        : 'bg-slate-200 shadow-sm'
                                    )}>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className={cn(
                                        "text-xs font-bold",
                                        ['pending_insurance', 'approved'].includes(request.status) ? 'text-slate-800' : 'text-slate-400'
                                    )}>
                                        Insurance Payer Clinical Review
                                    </p>
                                    {request.status === 'pending_insurance' && (
                                        <div className="mt-2.5 p-3.5 bg-blue-50/70 text-blue-800 text-[11px] rounded-xl border border-blue-100/60 font-semibold shadow-sm leading-normal">
                                            Case ID: #CB-AUTH-9912. The insurance utilization review team has received the medical necessity justification and is assessing the case.
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Step 4: Approval */}
                            <div className="relative">
                                <div className={cn(
                                    "absolute -left-[35.5px] top-0.5 h-4 w-4 rounded-full border-4 border-white shadow-md flex items-center justify-center transition-all duration-500",
                                    request.status === 'approved'
                                        ? 'bg-emerald-500 shadow-emerald-500/20'
                                        : 'bg-slate-200 shadow-sm'
                                    )}>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className={cn(
                                        "text-xs font-bold",
                                        request.status === 'approved' ? 'text-slate-800' : 'text-slate-400'
                                    )}>
                                        Prescription Coverage Approved
                                    </p>
                                    {request.status === 'approved' && (
                                        <div className="mt-2.5 p-4 bg-emerald-50/70 text-emerald-800 text-[11px] rounded-xl border border-emerald-100 flex gap-2.5 items-start font-semibold shadow-sm leading-normal">
                                            <CheckCircle className="h-4.5 w-4.5 shrink-0 text-emerald-600 mt-0.5" />
                                            <div>
                                                <p className="font-extrabold text-emerald-950">Prior Authorization Approved!</p>
                                                <p className="text-emerald-700 mt-0.5">Insurance covers this prescription. The drug has been released for pickup at your local CVS Pharmacy.</p>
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
                        <div className="p-5 bg-gradient-to-br from-blue-50/50 to-indigo-50/20 rounded-2xl border border-blue-100/60 shadow-sm glass-card-light">
                            <h5 className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                                <HelpCircle className="h-4 w-4 text-blue-500" />
                                Medical Vault
                            </h5>
                            <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                                The document vault enables immediate, secure documentation sharing. Your clinical provider can submit labs or charts, which the insurer views instantly, removing the patient from having to mail or fax clinical records.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
