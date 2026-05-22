import { useState } from 'react';
import { CreditCard, AlertCircle, CheckCircle, FileText, ArrowRight, Loader2, Landmark, Receipt } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export function BillingPage() {
    const { bill, disputeBill, resolveBill } = useApp();
    const [paying, setPaying] = useState(false);
    const [paid, setPaid] = useState(false);

    const handlePay = () => {
        setPaying(true);
        setTimeout(() => {
            setPaying(false);
            setPaid(true);
        }, 1200);
    };

    const statusLabel = bill.status === 'active' ? 'Payment Due' :
        bill.status === 'disputed_by_patient' ? 'Dispute Open' :
        paid ? 'Paid' : 'Resolved';

    const statusColor = bill.status === 'active'
        ? 'bg-red-50 text-red-700 border-red-200/80'
        : bill.status === 'disputed_by_patient'
        ? 'bg-amber-50 text-amber-700 border-amber-200/80'
        : paid
        ? 'bg-blue-50 text-blue-700 border-blue-200/80'
        : 'bg-emerald-50 text-emerald-700 border-emerald-200/80';

    return (
        <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gradient-gold flex items-center gap-2.5">
                        <Receipt className="h-7 w-7 text-amber-500" />
                        Billing &amp; Disputes
                    </h1>
                    <p className="text-slate-500 mt-1 font-semibold text-xs">Audit out-of-pocket charges, challenge coding discrepancies, and process copays.</p>
                </div>
            </div>

            {/* Bill / Invoice Card */}
            <div className="glass-panel-light rounded-3xl border border-slate-200/50 overflow-hidden shadow-premium">
                {/* Invoice Header */}
                <div className="p-6 border-b border-slate-200/50 bg-gradient-to-r from-amber-50/15 via-white/10 to-slate-50/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-amber-50 border border-amber-100/80 flex items-center justify-center text-amber-600 shadow-inner animate-float shadow-glow-amber-light">
                            <Landmark className="h-7 w-7" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2.5 flex-wrap">
                                <h3 className="font-extrabold text-slate-800 text-lg">{bill.provider}</h3>
                                <span className={cn(
                                    "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border tracking-wider",
                                    statusColor
                                )}>
                                    <span className={cn(
                                        "h-1.5 w-1.5 rounded-full",
                                        bill.status === 'active' ? 'bg-red-500 animate-pulse' :
                                        bill.status === 'disputed_by_patient' ? 'bg-amber-500 animate-pulse' :
                                        paid ? 'bg-blue-500' : 'bg-emerald-500'
                                    )} />
                                    {statusLabel}
                                </span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold mt-0.5">Service Date: {bill.serviceDate} • Invoice ID: {bill.id}</p>
                        </div>
                    </div>
                    <div className="text-left sm:text-right">
                        <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Balance Due</p>
                        <p className={cn(
                            "text-4xl font-extrabold mt-1.5 tracking-tight",
                            paid ? "text-blue-600" : "text-slate-800"
                        )}>
                            {paid ? '$0.00' : `$${bill.amount.toFixed(2)}`}
                        </p>
                    </div>
                </div>

                {/* Invoice Body */}
                <div className="p-6 space-y-6">
                    <div className="flex gap-4 items-start">
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60 shadow-sm shrink-0">
                            <FileText className="h-5 w-5 text-slate-500" />
                        </div>
                        <div className="flex-1 space-y-4">
                            <div>
                                <h4 className="font-extrabold text-slate-800 text-sm">{bill.description}</h4>
                                <p className="text-xs text-slate-400 font-bold mt-0.5">Procedure Code (CPT): <span className="font-mono">{bill.cptCode}</span></p>
                            </div>

                            {/* Comparison Panel if Billing Adjusted */}
                            {bill.status === 'resolved' && (
                                <div className="p-5 bg-gradient-to-br from-emerald-50/60 to-teal-50/20 border border-emerald-100/80 rounded-2xl space-y-3 shadow-sm glass-card-light">
                                    <h5 className="text-[9px] font-extrabold text-emerald-700 uppercase tracking-widest flex items-center gap-1.5">
                                        <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                                        CPT Code Correction Summary
                                    </h5>
                                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                                        <div className="border-r border-emerald-100 pr-4">
                                            <span className="text-slate-400 block text-[9px] uppercase font-extrabold tracking-wider">Original Claim</span>
                                            <p className="text-red-500 line-through mt-1.5 text-sm font-bold">$500.00</p>
                                            <p className="text-slate-400 text-[9px] mt-0.5 font-bold">Out-of-Network MRI Rate</p>
                                        </div>
                                        <div className="pl-2">
                                            <span className="text-slate-400 block text-[9px] uppercase font-extrabold tracking-wider">Adjusted In-Network</span>
                                            <p className="text-emerald-700 text-xl font-extrabold mt-0.5">$20.00</p>
                                            <p className="text-emerald-600 text-[9px] mt-0.5 font-extrabold">Copay Coverage Applied ✓</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Active Alert Coding Error */}
                            {bill.status === 'active' && (
                                <div className="p-5 bg-red-50/80 text-red-800 rounded-2xl border border-red-100/80 flex gap-3.5 animate-pulse-glow shadow-sm">
                                    <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-extrabold text-red-800 text-sm">Discrepancy Flagged: Out-of-Network Code</p>
                                        <p className="text-red-700 mt-1.5 leading-relaxed font-semibold text-xs">
                                            City Imaging Center is in-network under your Blue Cross PPO plan. However, CPT code 73721 has been flagged as "Out-of-Network Referral". Disputing this claim will prompt the clinic to adjust the coding.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Dispute Awaiting Action */}
                            {bill.status === 'disputed_by_patient' && (
                                <div className="p-5 bg-amber-50/80 text-amber-800 rounded-2xl border border-amber-100/80 flex gap-3.5 shadow-sm">
                                    <ArrowRight className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-extrabold text-amber-800 text-sm">In-Network Adjustment Requested</p>
                                        <p className="text-amber-700 mt-1.5 leading-relaxed font-semibold text-xs">
                                            A correction request has been forwarded to the billing office of {bill.provider}. They will verify the referral source and submit code 73721 under standard PPO rates. Typical review completes in 24 hours.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Paid Confirmation Screen */}
                            {paid && (
                                <div className="p-5 bg-gradient-to-br from-blue-50/60 to-indigo-50/20 text-blue-800 rounded-2xl border border-blue-100/80 flex gap-3.5 shadow-sm">
                                    <CheckCircle className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-extrabold text-blue-800 text-sm">Transaction Complete</p>
                                        <p className="text-blue-700 mt-1.5 leading-relaxed font-semibold text-xs">
                                            Receipt #CB-TXN-1092. Thank you for your payment of $20.00. Your balance is fully settled.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Operations */}
                <div className="p-5 border-t border-slate-200/50 bg-slate-50/30 flex justify-between items-center px-6">
                    <div>
                        {bill.status === 'disputed_by_patient' && (
                            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                                Awaiting clinic review...
                            </span>
                        )}
                    </div>
                    <div className="flex gap-3">
                        {bill.status === 'active' && (
                            <button
                                onClick={disputeBill}
                                className="px-4 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-red-600/15 transition-all active:scale-[0.98] hover:-translate-y-0.5"
                            >
                                <AlertCircle className="h-4 w-4" />
                                Dispute Coding Discrepancy
                            </button>
                        )}
                        {bill.status === 'disputed_by_patient' && (
                            <button
                                onClick={resolveBill}
                                className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/15 transition-all active:scale-[0.98] hover:-translate-y-0.5"
                            >
                                <CheckCircle className="h-4 w-4" />
                                (Simulate Clinic Coding Fix)
                            </button>
                        )}
                        {bill.status === 'resolved' && !paid && (
                            <button
                                onClick={handlePay}
                                disabled={paying}
                                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/15 transition-all active:scale-[0.98] hover:-translate-y-0.5"
                            >
                                {paying ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Processing Copay...
                                    </>
                                ) : (
                                    <>
                                        <CreditCard className="h-4 w-4" />
                                        Pay Copay ($20.00)
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
