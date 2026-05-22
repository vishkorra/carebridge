import { useState } from 'react';
import { CheckSquare, ShieldCheck, Loader2, Sparkles, ClipboardCheck, Zap } from 'lucide-react';

interface EligibilityResult {
    status: string;
    patientName: string;
    payerName: string;
    subscriberId: string;
    effectiveDate: string;
    deductible: {
        individual: { total: number; met: number };
        family: { total: number; met: number };
    };
    outOfPocket: { total: number; met: number };
    copays: {
        primaryCare: number;
        specialist: number;
        urgentCare: number;
        emergencyRoom: number;
    };
}

export function EligibilityPage() {
    const [patientName, setPatientName] = useState('Sarah Connor');
    const [payerId, setPayerId] = useState('BCBS-9901');
    const [groupNum, setGroupNum] = useState('BCBS-AMB-101');
    const [payerName, setPayerName] = useState('Blue Cross Blue Shield');
    const [verifying, setVerifying] = useState(false);
    const [result, setResult] = useState<EligibilityResult | null>(null);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setVerifying(true);
        setResult(null);
        setTimeout(() => {
            setVerifying(false);
            setResult({
                status: 'active',
                patientName,
                payerName,
                subscriberId: 'SUB-998877',
                effectiveDate: '01/01/2026',
                deductible: {
                    individual: { total: 1500, met: 1200 },
                    family: { total: 3000, met: 2500 }
                },
                copays: {
                    primaryCare: 20.00,
                    specialist: 40.00,
                    urgentCare: 50.00,
                    emergencyRoom: 150.00
                },
                outOfPocket: { total: 5000, met: 3400 }
            });
        }, 1200);
    };

    const copayItems = result ? [
        { label: 'Primary Care', value: result.copays.primaryCare },
        { label: 'Specialist', value: result.copays.specialist },
        { label: 'Urgent Care', value: result.copays.urgentCare },
        { label: 'Emergency', value: result.copays.emergencyRoom },
    ] : [];

    return (
        <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gradient-emerald flex items-center gap-2.5">
                        <ShieldCheck className="h-7 w-7 text-emerald-500" />
                        Eligibility Verification
                    </h1>
                    <p className="text-slate-500 mt-1 font-semibold text-xs">Submit benefit queries to health insurance clearinghouses to verify real-time coverage details.</p>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 bg-emerald-50/60 border border-emerald-200/50 rounded-xl shadow-sm">
                    <Zap className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest">Live 270/271</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form column */}
                <div className="lg:col-span-5">
                    <div className="glass-panel-light rounded-3xl border border-slate-200/50 p-6 shadow-premium space-y-5">
                        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200/50">
                            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100/80">
                                <ClipboardCheck className="h-4 w-4" />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-slate-800 text-sm">Benefits Verification Query</h3>
                                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">HIPAA 270 Transaction</p>
                            </div>
                        </div>

                        <form onSubmit={handleVerify} className="space-y-4">
                            <div>
                                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Patient Name</label>
                                <select
                                    value={patientName}
                                    onChange={(e) => {
                                        setPatientName(e.target.value);
                                        if (e.target.value === 'Sarah Connor') {
                                            setPayerId('BCBS-9901');
                                            setGroupNum('BCBS-AMB-101');
                                            setPayerName('Blue Cross Blue Shield');
                                        } else if (e.target.value === 'John Doe') {
                                            setPayerId('AET-8812');
                                            setGroupNum('AET-HMO-402');
                                            setPayerName('Aetna Health');
                                        } else {
                                            setPayerId('CIG-4491');
                                            setGroupNum('CIG-POS-900');
                                            setPayerName('Cigna');
                                        }
                                    }}
                                    className="w-full premium-input"
                                >
                                    <option value="Sarah Connor">Sarah Connor (P-101)</option>
                                    <option value="John Doe">John Doe (P-102)</option>
                                    <option value="Jane Smith">Jane Smith (P-103)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Insurance Payer</label>
                                <input
                                    type="text"
                                    value={payerName}
                                    readOnly
                                    className="w-full premium-input bg-slate-50/80 text-slate-400 cursor-not-allowed"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Payer ID</label>
                                    <input
                                        type="text"
                                        value={payerId}
                                        onChange={(e) => setPayerId(e.target.value)}
                                        className="w-full premium-input"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Group Number</label>
                                    <input
                                        type="text"
                                        value={groupNum}
                                        onChange={(e) => setGroupNum(e.target.value)}
                                        className="w-full premium-input"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={verifying}
                                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 text-white rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/15 transition-all active:scale-[0.98] hover:-translate-y-0.5"
                            >
                                {verifying ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Querying clearinghouse...
                                    </>
                                ) : (
                                    <>
                                        <CheckSquare className="h-4 w-4" />
                                        Verify Eligibility
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Results Column */}
                <div className="lg:col-span-7">
                    {verifying && (
                        <div className="h-full min-h-[300px] rounded-3xl flex flex-col items-center justify-center glass-panel-light border border-slate-200/50 p-8 text-center shadow-premium">
                            <div className="h-16 w-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-5 shadow-inner">
                                <Loader2 className="h-8 w-8 text-emerald-500 animate-spin" />
                            </div>
                            <h4 className="font-extrabold text-slate-800 text-sm">Performing Real-time 270 transaction...</h4>
                            <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed font-semibold">Fetching patient demographics and verifying deductible progress against clearinghouse cache.</p>
                        </div>
                    )}

                    {!verifying && !result && (
                        <div className="h-full min-h-[300px] rounded-3xl border border-dashed border-slate-200/80 flex flex-col items-center justify-center bg-slate-50/10 p-8 text-center glass-panel-light shadow-sm">
                            <div className="h-16 w-16 bg-white/80 text-slate-300 rounded-2xl flex items-center justify-center border border-slate-200/60 mb-5 shadow-sm">
                                <CheckSquare className="h-8 w-8 text-slate-300" />
                            </div>
                            <h4 className="font-extrabold text-slate-700 text-sm">Clearinghouse Ready</h4>
                            <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed font-semibold">Select patient file credentials and submit a verification query to review diagnostic and preventative benefit ratios.</p>
                        </div>
                    )}

                    {!verifying && result && (
                        <div className="glass-panel-light rounded-3xl border border-slate-200/50 p-6 shadow-premium space-y-6 animate-in zoom-in-95 duration-200">
                            {/* Result Header */}
                            <div className="flex justify-between items-center pb-5 border-b border-slate-200/50">
                                <div className="flex items-center gap-3.5">
                                    <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-emerald-500/15">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-slate-800 text-sm">{result.patientName}</h4>
                                        <p className="text-[10px] text-slate-400 font-bold">{result.payerName} • Member SUB-998877</p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[9px] font-extrabold uppercase px-3 py-1.5 rounded-full border border-emerald-200/60 tracking-wider">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Active Coverage
                                </span>
                            </div>

                            {/* Policy Accumulators */}
                            <div className="space-y-3.5">
                                <h5 className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Policy Accumulators</h5>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Individual Deductible */}
                                    <div className="p-4 bg-white/60 rounded-2xl border border-slate-200/55 glass-card-light space-y-2.5">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider">Ind. Deductible</span>
                                            <span className="text-xs font-extrabold text-slate-800">${result.deductible.individual.met} / ${result.deductible.individual.total}</span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-500"
                                                style={{ width: `${(result.deductible.individual.met / result.deductible.individual.total) * 100}%` }}
                                            />
                                        </div>
                                        <p className="text-[10px] text-slate-500 font-semibold">${result.deductible.individual.total - result.deductible.individual.met} remaining</p>
                                    </div>
                                    {/* OOP max */}
                                    <div className="p-4 bg-white/60 rounded-2xl border border-slate-200/55 glass-card-light space-y-2.5">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider">Out-of-Pocket Max</span>
                                            <span className="text-xs font-extrabold text-slate-800">${result.outOfPocket.met} / ${result.outOfPocket.total}</span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-indigo-400 to-violet-500 rounded-full transition-all duration-500"
                                                style={{ width: `${(result.outOfPocket.met / result.outOfPocket.total) * 100}%` }}
                                            />
                                        </div>
                                        <p className="text-[10px] text-slate-500 font-semibold">${result.outOfPocket.total - result.outOfPocket.met} remaining</p>
                                    </div>
                                </div>
                            </div>

                            {/* Copay Tier */}
                            <div className="space-y-3">
                                <h5 className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Benefit Copay Tier Rates</h5>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {copayItems.map((item) => (
                                        <div key={item.label} className="p-3.5 border border-slate-200/55 rounded-2xl text-center bg-white/60 glass-card-light hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200">
                                            <span className="text-slate-400 block text-[8px] uppercase font-extrabold tracking-wider">{item.label}</span>
                                            <p className="text-lg font-extrabold text-slate-800 mt-1.5">${item.value.toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Success note */}
                            <div className="p-4 bg-gradient-to-br from-emerald-50/60 to-teal-50/20 text-[10px] text-emerald-800 rounded-2xl border border-emerald-100 leading-relaxed font-semibold flex gap-2.5 items-start">
                                <Sparkles className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>Verification Successful: Benefits matching 271 response logs have been cache-loaded. These rates apply to in-network clinic rates under standard plan rules.</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
