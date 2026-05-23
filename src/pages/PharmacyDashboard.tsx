import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
    Pill, 
    CheckCircle, 
    AlertTriangle, 
    Sparkles, 
    Clock, 
    QrCode, 
    Layers,
    ShieldAlert
} from 'lucide-react';

export function PharmacyDashboard() {
    const { request, authPackets, updateAuthPacketStatus, rxDispensed, setRxDispensed } = useApp();
    const packet = authPackets[0];
    
    const dispenseSuccess = rxDispensed;
    const [backorderAlertSent, setBackorderAlertSent] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 4000);
    };

    const handleDispense = () => {
        setRxDispensed(true);
        showToast("Dispensed Janumet 50/1000mg. Printed label. Logged NCPDP SCRIPT txn.");
    };

    const handleBackorderAlert = () => {
        if (window.confirm("Warning: Reporting a backorder will reset the Prior Auth approval and prompt the doctor to select an alternative. Proceed?")) {
            setBackorderAlertSent(true);
            updateAuthPacketStatus(packet?.id || 'REQ-2024-001', 'pending_verification');
            showToast("InSTinct: Transmitted backorder alert to Dr. Smith's EHR. Altern. recommended.");
        }
    };

    const resetDispense = () => {
        setRxDispensed(false);
        setBackorderAlertSent(false);
    };

    const isPAApproved = packet && packet.status === 'approved';

    return (
        <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300">
            {/* Custom Toast Alert */}
            {toastMessage && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#121418] border border-orange-500/30 text-white px-4 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <Sparkles className="h-4 w-4 text-[#ff5a1f] shrink-0 animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider">{toastMessage}</span>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2.5 text-gradient-gold">
                        <Pill className="h-7 w-7 text-amber-400 animate-float" />
                        Pharmacy Fulfillment Dashboard
                    </h1>
                    <p className="text-slate-400 mt-1 font-semibold text-xs">CVS Pharmacy Node #5091 • Dispense approvals, formulary check integration, and inventory routing.</p>
                </div>
                <div className="flex items-center gap-2.5 bg-[#121418]/60 p-2 px-3.5 rounded-xl border border-white/5 font-mono text-[10px] text-slate-400">
                    <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    NCPDP SCRIPT NODE ACTIVE
                </div>
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-12 gap-6">
                
                {/* LEFT SIDE: Routed Rx Queue */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    <div className="glass-panel rounded-3xl overflow-hidden shadow-premium border border-white/5">
                        <div className="bg-[#121418]/65 p-4.5 border-b border-white/5 flex justify-between items-center">
                            <span className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-2">
                                <Layers className="h-4 w-4 text-amber-400" />
                                Inbound Specialty Prescriptions Queue
                            </span>
                            <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-bold uppercase">
                                Real-Time Benefit Check
                            </span>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Rx Card 1: Janumet for Sarah Connor (Tied to Auth state) */}
                            <div className="p-4 bg-[#0e1014]/60 border border-white/5 rounded-2xl space-y-4 shadow-inner hover:border-amber-500/15 transition-all">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-white/5 pb-3.5">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-extrabold text-sm text-white">Sarah Connor</h3>
                                            <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded font-mono text-slate-400 border border-white/5">MRN: P-101</span>
                                        </div>
                                        <p className="text-[10px] text-slate-450 mt-1 font-semibold">Ordered: Janumet 50/1000mg PO • 1 tab PO with dinner • Refills: 3</p>
                                    </div>
                                    
                                    <div className="text-right">
                                        <span className="text-[10px] text-slate-500 font-mono block">PAYER BENEFIT</span>
                                        <span className="text-white font-mono font-bold text-xs">Blue Cross Blue Shield</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <span className="text-[9px] text-slate-500 block uppercase">Prior Auth Status</span>
                                        {isPAApproved ? (
                                            <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                                <CheckCircle className="h-3.5 w-3.5" /> Approved (#REQ-2024-001)
                                            </span>
                                        ) : (
                                            <div>
                                                <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-extrabold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 animate-pulse">
                                                    <ShieldAlert className="h-3.5 w-3.5" /> Rejected (Auth Required)
                                                </span>
                                                {(() => {
                                                    const latestInsuranceNote = [...request.notes]
                                                        .reverse()
                                                        .find(n => n.text.startsWith('Insurance:'));
                                                    return latestInsuranceNote && (
                                                        <p className="text-[9.5px] text-rose-400 mt-1.5 font-bold leading-normal max-w-xs">
                                                            Payer Reason: {latestInsuranceNote.text.replace(/^Insurance:\s*/, '')}
                                                        </p>
                                                    );
                                                })()}
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <span className="text-[9px] text-slate-500 block uppercase">Patient Copay</span>
                                        <span className={`text-sm font-mono font-extrabold block mt-0.5 ${isPAApproved ? 'text-emerald-400' : 'text-rose-400 line-through'}`}>
                                            {isPAApproved ? "$10.00" : "$480.00"}
                                        </span>
                                    </div>

                                    <div>
                                        <span className="text-[9px] text-slate-500 block uppercase">Dispense Action</span>
                                        <span className="text-[10px] text-slate-350 font-bold block mt-1">
                                            {isPAApproved ? "Ready to dispense" : "Prior Auth Required"}
                                        </span>
                                    </div>
                                </div>

                                {/* Interactive Actions */}
                                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-3.5 border-t border-white/5">
                                    {isPAApproved ? (
                                        !dispenseSuccess ? (
                                            <>
                                                <button
                                                    onClick={handleBackorderAlert}
                                                    disabled={backorderAlertSent}
                                                    className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl border border-white/5 flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                                                >
                                                    <AlertTriangle className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                                                    {backorderAlertSent ? "Backorder Alert Sent" : "Report Backorder"}
                                                </button>
                                                
                                                <button
                                                    onClick={handleDispense}
                                                    className="bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/10 active:scale-95 transition-all"
                                                >
                                                    <QrCode className="h-3.5 w-3.5" />
                                                    Dispense & Fill Rx
                                                </button>
                                            </>
                                        ) : (
                                            <div className="w-full flex justify-between items-center bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
                                                <span className="text-[10px] text-emerald-450 font-bold flex items-center gap-2">
                                                    <CheckCircle className="h-4.5 w-4.5" /> Patient prescription dispensed and filled. Labels printed.
                                                </span>
                                                <button onClick={resetDispense} className="text-[9px] text-amber-500 hover:underline font-bold">Dispense again</button>
                                            </div>
                                        )
                                    ) : (
                                        <div className="w-full bg-[#1c1416] border border-rose-500/15 p-3 rounded-xl flex items-center justify-between gap-4">
                                            <p className="text-[10px] text-rose-400 font-semibold leading-relaxed">
                                                <strong className="text-white">InSTinct Advisory:</strong> Prescribing physician is compiling the clinical evidence packet. The pharmacy will receive automatic status logs once coverage is authenticated.
                                            </p>
                                            <button 
                                                onClick={handleBackorderAlert}
                                                className="bg-white/5 hover:bg-white/10 border border-white/5 text-amber-400 px-3.5 py-1.5 rounded-lg text-[9px] font-bold shrink-0"
                                            >
                                                Trigger Mock Backorder
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Rx Card 2: Humira (Mock) */}
                            <div className="p-4 bg-[#0e1014]/40 border border-white/5 rounded-2xl space-y-3 opacity-60">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-xs text-white">John Connor</h4>
                                        <p className="text-[9.5px] text-slate-500 mt-0.5">Humira 40mg/0.8mL Pen Kit • 1 kit subcutaneously every other week</p>
                                    </div>
                                    <span className="text-[9px] bg-rose-500/10 text-rose-450 border border-rose-500/20 px-2 py-0.5 rounded font-bold uppercase">
                                        Denied (Alternative Needed)
                                    </span>
                                </div>
                            </div>
                            
                            {/* Rx Card 3: Metformin (Mock) */}
                            <div className="p-4 bg-[#0e1014]/40 border border-white/5 rounded-2xl space-y-3 opacity-60">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-xs text-white">Sarah Connor (Historical)</h4>
                                        <p className="text-[9.5px] text-slate-500 mt-0.5">Metformin 500mg PO • 1 tab twice daily with meals</p>
                                    </div>
                                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold uppercase">
                                        Filled
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: INVENTORY & TRANS LOGS */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    
                    {/* Backorder Alert Visualizer */}
                    {backorderAlertSent && (
                        <div className="glass-panel border border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 via-zinc-900/40 to-amber-500/2 rounded-2xl p-5 shadow-premium animate-in zoom-in-95 duration-200">
                            <h4 className="font-extrabold text-amber-400 text-xs flex items-center gap-1.5 uppercase tracking-wider border-b border-yellow-555/10 pb-2 mb-3">
                                <ShieldAlert className="h-4.5 w-4.5 text-amber-400" />
                                InSTinct Handoff Router Active
                            </h4>
                            <p className="text-[10px] text-slate-400 leading-normal font-semibold">
                                CVS Pharmacy has reported a backorder for <strong className="text-white">Janumet 50/1000mg PO</strong>. InSTinct automatically intercepted the signal and routed it to Dr. Smith's EHR console.
                            </p>
                            
                            <div className="mt-3.5 bg-[#0a0b0d] rounded-xl border border-white/5 p-3 font-mono text-[9px] text-slate-500 space-y-2.5">
                                <div className="flex justify-between">
                                    <span>ALERT STATUS</span>
                                    <span className="text-amber-400 font-bold uppercase">Dispatched</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>ROUTING PROTOCOL</span>
                                    <span className="text-white">FHIR R4 / Da Vinci CRD</span>
                                </div>
                                <div className="space-y-1.5 border-t border-white/5 pt-2.5 mt-2">
                                    <span className="text-slate-450 uppercase text-[8px] font-bold">EHR Recommended Alternatives:</span>
                                    <div className="text-emerald-400 font-bold pl-2">└─ Metformin 500mg PO ($0 copay)</div>
                                    <div className="text-slate-400 pl-2">└─ Januvia 100mg PO ($20 copay)</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CVS Inventory Panel */}
                    <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-md p-5 space-y-4">
                        <h4 className="font-extrabold text-slate-400 text-[10px] uppercase tracking-widest border-b border-white/5 pb-2">
                            CVS Pharmacy Specialty Inventory
                        </h4>
                        
                        <div className="space-y-3 font-mono text-[10px]">
                            {[
                                { name: "Metformin 500mg PO", qty: "420 tabs", status: "In Stock", color: "text-emerald-400" },
                                { name: "Janumet 50/1000mg PO", qty: backorderAlertSent ? "0 tabs" : "12 tabs", status: backorderAlertSent ? "Out of Stock" : "Low Stock", color: backorderAlertSent ? "text-rose-400" : "text-amber-400" },
                                { name: "Humira 40mg/0.8mL Pen", qty: "0 packs", status: "Out of Stock", color: "text-rose-400" },
                                { name: "Lisinopril 10mg PO", qty: "1,200 tabs", status: "In Stock", color: "text-emerald-400" }
                            ].map((i, idx) => (
                                <div key={idx} className="flex justify-between items-center py-1.5 border-b border-white/5 last:border-b-0">
                                    <div>
                                        <p className="font-bold text-white font-sans">{i.name}</p>
                                        <p className="text-[8px] text-slate-500 font-semibold">{i.qty}</p>
                                    </div>
                                    <span className={`text-[9px] font-bold ${i.color}`}>{i.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pharmacy standards logs */}
                    <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-md p-5 space-y-4">
                        <h4 className="font-extrabold text-slate-400 text-[10px] uppercase tracking-widest border-b border-white/5 pb-2">
                            Secure NCPDP Audit Trail
                        </h4>

                        <div className="space-y-3 font-mono text-[9px] text-slate-500">
                            <div className="flex gap-2">
                                <Clock className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                                <div>
                                    <span className="text-white font-bold block">SCRIPTRxCheck</span>
                                    <span>RTPB benefit request checked for Sarah Connor. Copay evaluated.</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Clock className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                                <div>
                                    <span className="text-white font-bold block">SCRIPTPAStatusRef</span>
                                    <span>Auth matching for Janumet returned Code 70. Prior Auth trigger mapped.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
