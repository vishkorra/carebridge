import { useState } from 'react';
import { CheckCircle, FileText, Send, Calendar, Shield, Activity, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentVault } from '../components/DocumentVault';

export function DoctorDashboard() {
    const { request, updateStatus, addNote } = useApp();
    const [justification, setJustification] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            addNote(`Doctor: Submitted justification - "${justification}"`);
            updateStatus('pending_insurance');
            setIsSubmitting(false);
            setJustification('');
        }, 800);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2 text-gradient-emerald">
                        <Sparkles className="h-7 w-7 text-emerald-500 animate-pulse-glow" />
                        Provider Portal
                    </h1>
                    <p className="text-slate-500 mt-1 font-semibold text-xs">Submit prior authorization justifications and manage patient charts.</p>
                </div>
            </div>

            {/* Patient Header Banner */}
            <div className="glass-panel-light rounded-3xl shadow-premium border border-slate-200/50 overflow-hidden hover:shadow-glow-emerald-light transition-all duration-300">
                <div className="p-6 border-b border-slate-200/50 bg-gradient-to-r from-slate-50/40 via-white/10 to-slate-50/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-lg shadow-emerald-500/15 animate-float shadow-glow-emerald-light">
                            {request.patientName[0]}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-xl font-extrabold text-slate-800">{request.patientName}</h3>
                                <span className="text-[9px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full font-extrabold uppercase border border-emerald-200/60 tracking-wider">Patient File</span>
                            </div>
                            <p className="text-xs text-slate-400 font-bold mt-0.5">Female • Age 42 • DOB: 05/12/1984</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-450 font-bold uppercase tracking-wider">Auth Status:</span>
                        <StatusBadge status={request.status} />
                    </div>
                </div>

                {/* Patient Summary Details Grid */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-200/50 bg-slate-50/20">
                    <div className="flex items-start gap-3.5 p-5 rounded-2xl border border-slate-200/55 bg-white/40 hover:bg-white/90 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300">
                        <div className="p-2 rounded-xl bg-slate-100/80 text-slate-500 border border-slate-200/50">
                            <Shield className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Insurance Coverage</p>
                            <p className="text-sm font-extrabold text-slate-800 mt-1">Blue Cross Blue Shield</p>
                            <p className="text-[10px] text-slate-450 font-semibold mt-0.5">Group: #BCBS-AMB-101 • Subscriber: Sarah Connor</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3.5 p-5 rounded-2xl border border-slate-200/55 bg-white/40 hover:bg-white/90 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300">
                        <div className="p-2 rounded-xl bg-slate-100/80 text-slate-500 border border-slate-200/50">
                            <Activity className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Active Diagnoses</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                                <span className="text-[9px] bg-emerald-50/60 text-emerald-800 px-2.5 py-1 rounded-lg font-bold border border-emerald-100 shadow-sm">Essential Hypertension (I10)</span>
                                <span className="text-[9px] bg-emerald-50/60 text-emerald-800 px-2.5 py-1 rounded-lg font-bold border border-emerald-100 shadow-sm">Type 2 Diabetes (E11.9)</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-start gap-3.5 p-5 rounded-2xl border border-slate-200/55 bg-white/40 hover:bg-white/90 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300">
                        <div className="p-2 rounded-xl bg-slate-100/80 text-slate-500 border border-slate-200/50">
                            <Calendar className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Last Encounter</p>
                            <p className="text-sm font-extrabold text-slate-800 mt-1">Office Visit - Nov 20, 2024</p>
                            <p className="text-[10px] text-slate-450 font-semibold mt-0.5">Ambulatory clinic encounter signed by Dr. Smith</p>
                        </div>
                    </div>
                </div>

                {/* Working Space */}
                <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Prior Auth Details & Justification Box */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="bg-gradient-to-br from-slate-50/50 to-white/40 rounded-2xl p-5 border border-slate-200/60 shadow-sm glass-card-light">
                            <h4 className="font-extrabold text-slate-500 text-[10px] mb-3.5 flex items-center gap-1.5 tracking-widest uppercase">
                                <FileText className="h-4 w-4 text-slate-400" />
                                Medication Order Details
                            </h4>
                            <div className="space-y-3 text-xs font-semibold">
                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                    <span className="text-slate-500">Medication ordered:</span>
                                    <span className="text-slate-850 font-extrabold">{request.medication}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                    <span className="text-slate-500">Coverage rules:</span>
                                    <span className="text-red-600 font-extrabold">PA required • Metformin trial suggested</span>
                                </div>
                                <div className="flex justify-between pb-1">
                                    <span className="text-slate-500">Clinical Mismatch:</span>
                                    <span className="text-amber-800 font-extrabold bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">Generic fails GI tolerance</span>
                                </div>
                            </div>
                        </div>

                        {request.status === 'denied_initial' || request.status === 'action_required_doctor' ? (
                            <div className="border border-emerald-200 bg-gradient-to-br from-emerald-50/30 via-white/50 to-teal-50/10 rounded-2xl p-6 shadow-premium shadow-glow-emerald-light">
                                <h4 className="font-extrabold text-emerald-800 text-sm flex items-center gap-2 mb-4">
                                    <Sparkles className="h-4.5 w-4.5 text-emerald-600 animate-pulse-glow" />
                                    Prior Auth Justification Form
                                </h4>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest mb-2">
                                            Clinical Necessity / Failure of Alternatives Justification
                                        </label>
                                        <textarea
                                            value={justification}
                                            onChange={(e) => setJustification(e.target.value)}
                                            className="w-full premium-input focus:border-emerald-500/60 focus:ring-emerald-500/50 focus:ring-2 min-h-[140px]"
                                            placeholder="e.g., Patient tried standard generic metformin and experienced severe gastrointestinal side effects. Janumet's combination formulation is clinically required to manage glycemic control..."
                                            required
                                         />
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-3 rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-emerald-600/15 transition-all active:scale-[0.98]"
                                        >
                                            <Send className="h-4 w-4" />
                                            {isSubmitting ? 'Submitting Case...' : 'Submit Authorization Request'}
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-emerald-600 font-semibold leading-relaxed">
                                        * Submitting this authorization will attach the notes to the claim request and update the status, notifying the payer review board immediately.
                                    </p>
                                </form>
                            </div>
                        ) : (
                            <div className="p-8 bg-slate-50/40 rounded-2xl border border-dashed border-slate-200/85 text-center flex flex-col items-center justify-center min-h-[220px]">
                                <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100/80 flex items-center justify-center mb-4 shadow-inner">
                                    <CheckCircle className="h-7 w-7" />
                                </div>
                                <h5 className="font-extrabold text-slate-800 text-sm">Prior Auth Submitted</h5>
                                <p className="text-xs text-slate-500 mt-1.5 max-w-sm leading-relaxed font-semibold">There are no pending action items for this request. Case is currently under review by the insurance clinical board.</p>
                            </div>
                        )}
                    </div>

                    {/* Document Vault Column */}
                    <div className="lg:col-span-5 space-y-6">
                        <DocumentVault />
                        <div className="p-5 bg-gradient-to-br from-emerald-50/50 to-teal-50/20 rounded-2xl border border-emerald-100/60 shadow-premium glass-card-light">
                            <h5 className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                                <Sparkles className="h-4 w-4 text-emerald-500" />
                                Interactive Medical Vault
                            </h5>
                            <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                                Upload diagnostic laboratory reports, clinical chart logs, or formulary exceptions. Reviewers at Blue Cross Blue Shield inspect documents inside this portal immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
