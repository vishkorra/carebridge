import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
    Cpu, 
    ShieldCheck, 
    MessageSquare, 
    CheckCircle, 
    XCircle, 
    Send, 
    HelpCircle, 
    Clock, 
    AlertCircle, 
    Lock, 
    Terminal, 
    RefreshCw,
    Check,
    Coins
} from 'lucide-react';

export function CoderCockpit() {
    const { 
        codingEncounters, 
        updateCodingCodeStatus, 
        addCoderQuery, 
        submitCodingClaim,
        currentRole
    } = useApp();

    const encounter = codingEncounters[0];
    const [selectedCode, setSelectedCode] = useState<string | null>(null);
    const [queryText, setQueryText] = useState('');
    const [activeQueryCode, setActiveQueryCode] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [ledgerHash, setLedgerHash] = useState('');
    const [ledgerBlock, setLedgerBlock] = useState(0);

    if (!encounter) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-slate-500">
                <Cpu className="h-10 w-10 text-slate-600 animate-pulse mb-3" />
                <p className="font-bold text-sm">No encounters found for coding audit.</p>
            </div>
        );
    }

    const highlightMatches = (text: string) => {
        if (!text) return text;
        const terms = [
            { phrase: "essential primary hypertension", code: "I10", color: "emerald" },
            { phrase: "Type 2 Diabetes Mellitus", code: "E11.9", color: "cyan" },
            { phrase: "Outpatient Office Visit", code: "99214", color: "indigo" }
        ];
        
        let parts: { text: string; isMatch: boolean; code?: string; color?: string }[] = [{ text, isMatch: false }];
        
        terms.forEach(term => {
            const nextParts: typeof parts = [];
            parts.forEach(part => {
                if (part.isMatch) {
                    nextParts.push(part);
                } else {
                    const index = part.text.toLowerCase().indexOf(term.phrase.toLowerCase());
                    if (index !== -1) {
                        const before = part.text.substring(0, index);
                        const matchText = part.text.substring(index, index + term.phrase.length);
                        const after = part.text.substring(index + term.phrase.length);
                        if (before) nextParts.push({ text: before, isMatch: false });
                        nextParts.push({ text: matchText, isMatch: true, code: term.code, color: term.color });
                        if (after) nextParts.push({ text: after, isMatch: false });
                    } else {
                        nextParts.push(part);
                    }
                }
            });
            parts = nextParts;
        });

        return parts.map((p, idx) => {
            if (p.isMatch) {
                const isSelected = selectedCode === p.code;
                const colorClasses = 
                    p.color === 'emerald' ? (isSelected ? 'bg-emerald-500/25 text-emerald-300 border-emerald-400 border-b-2' : 'bg-emerald-500/10 text-emerald-400/90 border-emerald-500/30 border-b') :
                    p.color === 'cyan' ? (isSelected ? 'bg-cyan-500/25 text-cyan-300 border-cyan-400 border-b-2' : 'bg-cyan-500/10 text-cyan-400/90 border-cyan-500/30 border-b') :
                    (isSelected ? 'bg-indigo-500/25 text-indigo-300 border-indigo-400 border-b-2' : 'bg-indigo-500/10 text-indigo-400/90 border-indigo-500/30 border-b');
                return (
                    <span
                        key={idx}
                        onClick={() => setSelectedCode(p.code || null)}
                        className={`cursor-pointer px-1.5 py-0.5 rounded font-medium transition-all duration-300 ${colorClasses} hover:bg-white/15`}
                        title={`Click to focus code suggestion ${p.code}`}
                    >
                        {p.text}
                    </span>
                );
            }
            return p.text;
        });
    };

    const handleQueryClick = (code: string) => {
        setActiveQueryCode(code);
        setQueryText(`Dr. Smith, regarding the diagnosis of ${code} in the assessment: please confirm if the severity and medication intolerances support this specific billing code classification and documentation requirements...`);
    };

    const handleSendQuery = () => {
        if (!queryText.trim() || !activeQueryCode) return;
        addCoderQuery(encounter.id, `Query for ${activeQueryCode}: ${queryText}`);
        updateCodingCodeStatus(encounter.id, activeQueryCode, 'queried');
        setQueryText('');
        setActiveQueryCode(null);
    };

    const handleSubmitLedger = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            submitCodingClaim(encounter.id);
            setIsSubmitting(false);
            setSubmitSuccess(true);
            const characters = 'abcdef0123456789';
            let hash = '0x';
            for (let i = 0; i < 40; i++) {
                hash += characters.charAt(Math.floor(Math.random() * characters.length));
            }
            setLedgerHash(hash);
            setLedgerBlock(Math.floor(Math.random() * 50000) + 120000);
        }, 1800);
    };

    const resetClaim = () => {
        setSubmitSuccess(false);
        setLedgerHash('');
        setLedgerBlock(0);
        // Reset all back to pending in context
        encounter.codes.forEach(c => updateCodingCodeStatus(encounter.id, c.code, 'pending'));
    };

    const hasQueried = encounter.codes.some(c => c.status === 'queried');

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-5">
                <div>
                    <div className="flex items-center gap-2">
                        <div className={`h-7 w-7 rounded-lg flex items-center justify-center border transition-colors ${currentRole === 'insurance' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}>
                            <Cpu className="h-4.5 w-4.5" />
                        </div>
                        <h2 className="text-xl font-extrabold text-white tracking-tight">
                            {currentRole === 'insurance' ? 'AI Coding Claims Auditor' : 'AI-Assisted Coder Cockpit'}
                        </h2>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${currentRole === 'insurance' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}>
                            Beta Module v3.0
                        </span>
                    </div>
                    <p className="text-[11px] text-slate-450 mt-1 font-semibold">
                        {currentRole === 'insurance' 
                            ? 'Verify diagnostic and procedural codes against provider clinical documentation to prevent billing mismatches and fraud.'
                            : 'Real-time evidence audits, GRC rule checks, and purpose-based PHI data minimizing prior to claims ledger compilation.'}
                    </p>
                </div>
                
                {submitSuccess && (
                    <button 
                        onClick={resetClaim}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Audit Next Encounter
                    </button>
                )}
            </div>

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-12 gap-6">
                
                {/* LEFT SIDE: Progress Note Audit and Clinician Portal */}
                <div className="col-span-12 lg:col-span-7 space-y-6">
                    
                    {/* SOAP Note Visual Audit Card */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5">
                        <div className="bg-[#121418]/65 p-4 border-b border-white/5 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Terminal className="h-4 w-4 text-emerald-400" />
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">SOAP Note Viewer & Clinical Citation Logs</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-slate-450 font-mono">
                                <span>PATIENT: <strong>Sarah Connor</strong></span>
                                <span>•</span>
                                <span>DATE: <strong>{encounter.date}</strong></span>
                            </div>
                        </div>

                        <div className="p-6 space-y-5">
                            <div className="space-y-1.5">
                                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-extrabold block">Subjective / Chief Complaint</span>
                                <div className="p-4 bg-[#0a0b0d] rounded-xl border border-white/5 text-xs text-slate-300 font-mono leading-relaxed shadow-inner">
                                    {highlightMatches(encounter.subjective)}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-extrabold block">Assessment & Clinical Plan</span>
                                <div className="p-4 bg-[#0a0b0d] rounded-xl border border-white/5 text-xs text-slate-300 font-mono leading-relaxed shadow-inner">
                                    {highlightMatches(encounter.assessment)}
                                </div>
                            </div>

                            <div className="bg-[#121418]/30 rounded-xl border border-white/5 p-3.5 flex items-start gap-3">
                                <AlertCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                                <p className="text-[10px] text-slate-400 leading-normal">
                                    <strong className="text-slate-200">Interactive Audit Feature:</strong> Click on the code tags in the progress note or in the suggestions menu to cross-reference citations. Highlighted blocks show the exact EHR phrase matching the billing rules.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Physician Query Board & History */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5">
                        <div className="bg-[#121418]/65 p-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <MessageSquare className="h-4 w-4 text-emerald-400" />
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">Clinician Query Communication Trail</span>
                            </div>
                            <span className="bg-[#101216] border border-white/5 text-slate-400 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
                                {encounter.queryHistory.length} Active Queries
                            </span>
                        </div>

                        <div className="p-6 space-y-4">
                            {encounter.queryHistory.length === 0 ? (
                                <div className="text-center py-6 text-slate-500 text-[11px] font-medium">
                                    No active physician queries. Document is audit-ready.
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {encounter.queryHistory.map((query, idx) => (
                                        <div key={idx} className="p-3.5 bg-[#0a0b0d] rounded-xl border border-yellow-500/10 flex items-start gap-3 shadow-inner">
                                            <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                                            <div className="space-y-1">
                                                <div className="flex justify-between items-center text-[10px]">
                                                    <span className="font-bold text-amber-400 uppercase">CODER QUERY SENT</span>
                                                    <span className="text-slate-500 font-mono">Pending Dr. Marcus Smith Reply</span>
                                                </div>
                                                <p className="text-[10px] text-slate-350 font-mono leading-relaxed">{query}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Collapsible query entry form */}
                            {activeQueryCode && (
                                <div className="p-4 bg-[#14161c] rounded-xl border border-yellow-500/20 space-y-3 animate-in fade-in duration-200">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-[10px] text-amber-400 uppercase">Drafting Clarification Query ({activeQueryCode})</span>
                                        <button 
                                            onClick={() => setActiveQueryCode(null)}
                                            className="text-slate-550 hover:text-white font-bold text-xs"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                    <textarea
                                        value={queryText}
                                        onChange={(e) => setQueryText(e.target.value)}
                                        className="w-full bg-[#0a0b0d] border border-white/10 rounded-xl p-3 text-xs font-mono text-slate-200 h-24 focus:outline-none focus:border-yellow-500/35 focus:ring-1 focus:ring-yellow-500/20"
                                    />
                                    <div className="flex justify-end">
                                        <button
                                            onClick={handleSendQuery}
                                            className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-[10px] uppercase px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md shadow-amber-500/10 active:scale-95 transition-all"
                                        >
                                            <Send className="h-3 w-3" />
                                            Transmit Query
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: AI Suggestions, GRC Policy checks & Ledger submission */}
                <div className="col-span-12 lg:col-span-5 space-y-6">
                    
                    {/* AI Suggestions Panel */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5">
                        <div className="bg-[#121418]/65 p-4 border-b border-white/5 flex items-center justify-between">
                            <span className="font-extrabold text-xs text-white uppercase tracking-wider">AI Coding Suggestions</span>
                            <span className="bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 px-2 py-0.5 rounded text-[9px] font-bold">
                                EVIDENCE LINKED
                            </span>
                        </div>

                        <div className="p-4 space-y-3.5 max-h-[360px] overflow-y-auto">
                            {encounter.codes.map((c) => {
                                const isFocused = selectedCode === c.code;
                                const statusColors = {
                                    pending: 'bg-white/5 text-slate-350 border-white/5',
                                    approved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                                    rejected: 'bg-rose-500/10 text-rose-450 border-rose-500/20',
                                    queried: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                };
                                
                                return (
                                    <div 
                                        key={c.code}
                                        onClick={() => setSelectedCode(c.code)}
                                        className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-300 ${
                                            isFocused 
                                            ? 'bg-[#15171f] border-emerald-500/35 shadow-md' 
                                            : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-extrabold text-xs text-white">{c.code}</span>
                                                    <span className="bg-white/5 px-1.5 py-0.5 rounded font-mono text-[9px] text-slate-400 border border-white/5">
                                                        {c.category}
                                                    </span>
                                                </div>
                                                <p className="text-[10px] text-slate-300 font-semibold mt-1 leading-snug">{c.display}</p>
                                            </div>
                                            <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${statusColors[c.status]}`}>
                                                {c.status}
                                            </span>
                                        </div>

                                        {/* Confidence bar */}
                                        <div className="mt-3.5 flex items-center justify-between text-[9px] text-slate-450 font-semibold">
                                            <span>AI Confidence Rationale</span>
                                            <span className="text-emerald-400 font-mono">{(c.confidence * 100).toFixed(0)}%</span>
                                        </div>
                                        <div className="w-full bg-[#0a0b0d] h-1 rounded-full mt-1.5 overflow-hidden border border-white/5">
                                            <div 
                                                className="bg-emerald-400 h-full rounded-full shadow-glow-emerald-light transition-all duration-500"
                                                style={{ width: `${c.confidence * 100}%` }}
                                            />
                                        </div>

                                        {/* Actions */}
                                        {c.status === 'pending' && (
                                            <div className="mt-3.5 flex items-center justify-end gap-2 pt-2 border-t border-white/5">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleQueryClick(c.code);
                                                    }}
                                                    className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-[9px] uppercase px-2.5 py-1.5 rounded-lg border border-white/5 flex items-center gap-1 active:scale-95 transition-all"
                                                >
                                                    <HelpCircle className="h-3 w-3 text-amber-400" />
                                                    Query MD
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        updateCodingCodeStatus(encounter.id, c.code, 'rejected');
                                                    }}
                                                    className="bg-rose-500/10 hover:bg-rose-500/15 text-rose-400 font-bold text-[9px] uppercase px-2.5 py-1.5 rounded-lg border border-rose-500/10 flex items-center gap-1 active:scale-95 transition-all"
                                                >
                                                    <XCircle className="h-3 w-3" />
                                                    Reject
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        updateCodingCodeStatus(encounter.id, c.code, 'approved');
                                                    }}
                                                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[9px] uppercase px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-md shadow-emerald-500/10 active:scale-95 transition-all"
                                                >
                                                    <Check className="h-3 w-3" />
                                                    Approve
                                                </button>
                                            </div>
                                        )}

                                        {c.status !== 'pending' && (
                                            <div className="mt-3 flex justify-end">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        updateCodingCodeStatus(encounter.id, c.code, 'pending');
                                                    }}
                                                    className="text-[9px] text-[#ff5a1f] hover:underline font-bold"
                                                >
                                                    Reset audit decision
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* GRC Compliance & HIPAA Moat */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5">
                        <div className="bg-[#121418]/65 p-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Lock className="h-4 w-4 text-emerald-450" />
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">GRC Rules Compliance</span>
                            </div>
                            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold uppercase">
                                HIPAA Secure
                            </span>
                        </div>

                        <div className="p-5 space-y-3.5">
                            {[
                                { title: "Minimum Necessary PHI Audit", desc: "Psychotherapy files and unrelated labs masked", status: "passed" },
                                { title: "Role-Based Access Policy", desc: "Audit session bound to certified coder credentials", status: "passed" },
                                { title: "Clinical Evidence References", desc: "Codes linked to specific subjective/assessment text blocks", status: "passed" },
                                { title: "Clinician Signoff Loop", desc: "No pending clarification query flags", status: hasQueried ? "warning" : "passed" }
                            ].map((rule, idx) => (
                                <div key={idx} className="flex justify-between items-start text-xs border-b border-white/5 pb-2.5 last:border-b-0 last:pb-0">
                                    <div>
                                        <h5 className="font-bold text-slate-200 text-[11px]">{rule.title}</h5>
                                        <p className="text-[9px] text-slate-450 mt-0.5 font-medium">{rule.desc}</p>
                                    </div>
                                    {rule.status === 'passed' ? (
                                        <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                            <ShieldCheck className="h-3 w-3" /> Passed
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1 text-[9px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 animate-pulse">
                                            <Clock className="h-3 w-3" /> Query Sent
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Claims Ledger Action Submission */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5">
                        <div className="p-6 space-y-4">
                            {!submitSuccess ? (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-slate-400 font-bold">Approved Codes Set:</span>
                                        <span className="text-white font-mono font-bold">
                                            {encounter.codes.filter(c => c.status === 'approved').map(c => c.code).join(', ') || 'None'}
                                        </span>
                                    </div>
                                    
                                    <button
                                        onClick={handleSubmitLedger}
                                        disabled={isSubmitting || hasQueried}
                                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[11px] uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md shadow-emerald-500/15 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-98"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <RefreshCw className="h-4 w-4 animate-spin text-white" />
                                                Compiling Audit Ledger Blocks...
                                            </>
                                        ) : (
                                            <>
                                                <Coins className="h-4 w-4" />
                                                Compile & Sign Claims Ledger Entry
                                            </>
                                        )}
                                    </button>
                                    
                                    {hasQueried && (
                                        <p className="text-[10px] text-center text-amber-400 font-medium">
                                            Cannot submit claims while clinician query validation is active.
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-emerald-450 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-extrabold text-xs text-white">Claims Ledger Synced &amp; Claim Submitted</h4>
                                            <p className="text-[10px] text-slate-400 mt-1 leading-normal font-medium">
                                                The approved diagnostic data and clinical signatures have been written to the InSTinct Claims Ledger and the claim has been submitted to the clearinghouse (BCBS Payer Gateway) under Claim ID <strong className="text-emerald-400">CLM-2026-ENC4029</strong>.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Ledger block detail sheet */}
                                    <div className="bg-[#0b0c0e] rounded-xl border border-white/5 p-4.5 space-y-2.5 font-mono text-[9px]">
                                        <div className="flex justify-between items-center text-slate-500">
                                            <span>TRANSACTION TYPE</span>
                                            <span className="text-white font-bold">CLAIMS_SUBMIT_R3</span>
                                        </div>
                                        <div className="flex justify-between items-center text-slate-500">
                                            <span>LEDGER BLOCK</span>
                                            <span className="text-cyan-400 font-bold">#{ledgerBlock}</span>
                                        </div>
                                        <div className="flex justify-between items-start text-slate-500">
                                            <span>LEDGER INDEX HASH</span>
                                            <span className="text-slate-300 font-semibold break-all text-right max-w-[200px]">
                                                {ledgerHash}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center text-slate-500 border-t border-white/5 pt-2.5 mt-2">
                                            <span>GAS ESTIMATION</span>
                                            <span className="text-emerald-400 font-bold">0.00041 ETH</span>
                                        </div>
                                        <div className="flex justify-between items-center text-slate-500">
                                            <span>TIMESTAMP</span>
                                            <span className="text-white font-bold">{new Date().toISOString()}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    
                </div>
                
            </div>
        </div>
    );
}
