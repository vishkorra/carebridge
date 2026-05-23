import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
    Pill, 
    Shield, 
    CheckCircle, 
    AlertTriangle, 
    Eye, 
    EyeOff, 
    Send, 
    ArrowRight, 
    Sparkles, 
    Activity, 
    Lock, 
    FileSignature, 
    Network,
    LockKeyhole,
    RefreshCw
} from 'lucide-react';

export function AuthPacketBuilder() {
    const { authPackets, updateAuthPacketStatus } = useApp();
    const packet = authPackets[0] || {
        id: 'REQ-2024-001',
        patientName: 'Sarah Connor',
        drug: 'Janumet 50/1000mg',
        status: 'pending_verification',
        failedAlternative: 'Metformin 500mg PO',
        alternativeGIIntolerance: true,
        hba1cValue: '8.4% (Dated: 2026-05-10)',
        maskedSections: []
    };

    const [currentStep, setCurrentStep] = useState(1);
    const [selectedAlternative, setSelectedAlternative] = useState('Metformin');
    const [evidenceApproved, setEvidenceApproved] = useState({
        metforminFailure: true,
        hba1cLab: true,
        clinicalNotes: true
    });
    
    const [maskedSections, setMaskedSections] = useState<string[]>([
        'Psychotherapy Notes', 
        'Unrelated Knee MRI Scan'
    ]);

    const [isTransmitting, setIsTransmitting] = useState(false);
    const [authResult, setAuthResult] = useState<'pending' | 'under_review' | 'approved' | null>(null);
    const [selectedGraph, setSelectedGraph] = useState<'workflow' | 'policy' | 'access'>('workflow');

    const toggleMask = (section: string) => {
        setMaskedSections(prev => 
            prev.includes(section) 
                ? prev.filter(s => s !== section) 
                : [...prev, section]
        );
    };

    const handleRunRules = () => {
        setCurrentStep(2);
    };

    const handleVerifyEvidence = () => {
        setCurrentStep(3);
    };

    const handleApplyPrivacy = () => {
        setCurrentStep(4);
    };

    const handleTransmitPacket = () => {
        setIsTransmitting(true);
        updateAuthPacketStatus(packet.id, 'submitted');
        
        setTimeout(() => {
            setIsTransmitting(false);
            setAuthResult('under_review');
            
            setTimeout(() => {
                setAuthResult('approved');
                updateAuthPacketStatus(packet.id, 'approved');
            }, 2500);
        }, 1200);
    };

    const handleReset = () => {
        setCurrentStep(1);
        setAuthResult(null);
        updateAuthPacketStatus(packet.id, 'pending_verification');
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-5">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                            <Pill className="h-4.5 w-4.5" />
                        </div>
                        <h2 className="text-xl font-extrabold tracking-tight text-gradient-indigo">Clean Rx Engine</h2>
                        <span className="bg-indigo-500/10 text-indigo-400 text-[9px] font-bold px-2 py-0.5 rounded-full border border-indigo-500/20 uppercase tracking-wider">
                            Real-Time Benefit v1.0
                        </span>
                    </div>
                    <p className="text-[11px] text-slate-450 mt-1 font-semibold">
                        Check real-time formulary coverage, auto-compile prior authorization evidence packs, and apply cryptographic PHI masking.
                    </p>
                </div>
            </div>

            {/* Stepper Widget */}
            <div className="glass-panel p-4.5 rounded-2xl flex items-center justify-between gap-2 max-w-4xl mx-auto border border-white/5 shadow-md">
                {[
                    { step: 1, title: "1. Benefit Alert", desc: "Formulary Rules" },
                    { step: 2, title: "2. Evidence Extract", desc: "EHR AI Harvest" },
                    { step: 3, title: "3. Privacy Moat", desc: "PHI Masking" },
                    { step: 4, title: "4. Review & Submit", desc: "Payer Transmit" }
                ].map((s) => (
                    <React.Fragment key={s.step}>
                        <div 
                            onClick={() => currentStep >= s.step && setCurrentStep(s.step)}
                            className={`flex items-center gap-3 cursor-pointer select-none transition-all duration-300 ${
                                currentStep === s.step 
                                ? 'text-indigo-400 font-bold scale-[1.02]' 
                                : currentStep > s.step 
                                ? 'text-emerald-400 hover:text-emerald-300 font-semibold' 
                                : 'text-slate-500 pointer-events-none'
                            }`}
                        >
                            <div className={`h-7 w-7 rounded-xl flex items-center justify-center text-xs font-bold border transition-colors ${
                                currentStep === s.step 
                                ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-400 shadow-glow-indigo-light' 
                                : currentStep > s.step 
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                                : 'bg-[#121418] border-white/5 text-slate-500'
                            }`}>
                                {s.step}
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="text-[10px] uppercase tracking-wider leading-none">{s.title}</p>
                                <p className="text-[9px] text-slate-450 mt-0.5">{s.desc}</p>
                            </div>
                        </div>
                        {s.step < 4 && (
                            <ArrowRight className={`h-4 w-4 hidden sm:block ${
                                currentStep > s.step ? 'text-emerald-500/50' : 'text-slate-700'
                            }`} />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Step Content Area */}
            <div className="grid grid-cols-12 gap-6">
                
                {/* WIZARD CONTAINER */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    
                    {/* STEP 1: CLEAN PRESCRIPTION ALERT */}
                    {currentStep === 1 && (
                        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="bg-[#121418]/65 p-4.5 border-b border-white/5 flex justify-between items-center">
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">Step 1: Clean Prescription Formulary Engine</span>
                                <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-1.5 uppercase">
                                    <AlertTriangle className="h-3 w-3" /> PA Required
                                </span>
                            </div>
                            
                            <div className="p-6 space-y-6">
                                <div className="p-4 bg-[#14161c] border border-red-500/20 rounded-xl flex items-start gap-4 shadow-inner">
                                    <div className="h-9 w-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-405 shrink-0">
                                        <AlertTriangle className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">Payer Formulary Warning</h4>
                                        <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                                            Sarah Connor's plan (<strong className="text-white">Blue Cross Blue Shield</strong>) requires a Prior Authorization packet for <strong className="text-white">Janumet 50/1000mg PO</strong>.
                                        </p>
                                        <div className="mt-3.5 bg-[#0a0b0d] border border-white/5 p-3 rounded-lg text-[10px] text-slate-450 font-mono leading-relaxed">
                                            <strong className="text-slate-350">BCBS Rule Code PA-70:</strong> Patient must show documented trial and therapeutic failure of generic first-line therapy (<strong className="text-emerald-450 font-bold">Metformin 500mg</strong>) OR show documented medical contraindications.
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3.5">
                                    <h4 className="font-extrabold text-[11px] text-slate-300 uppercase tracking-widest">Therapeutic Alternatives Available</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                        <div className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                            selectedAlternative === 'Metformin' 
                                            ? 'bg-emerald-500/5 border-emerald-500/30' 
                                            : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'
                                        }`}
                                        onClick={() => setSelectedAlternative('Metformin')}
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-xs text-white">Metformin 500mg PO</span>
                                                <span className="bg-emerald-500/20 text-emerald-400 text-[8px] font-bold px-1.5 py-0.5 rounded border border-emerald-500/30 uppercase">
                                                    Preferred ($0 Copay)
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-450 mt-1">Generic step-1 alternative. Requires trial failure before Janumet auth.</p>
                                        </div>

                                        <div className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                            selectedAlternative === 'Janumet' 
                                            ? 'bg-indigo-500/5 border-indigo-500/30' 
                                            : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'
                                        }`}
                                        onClick={() => setSelectedAlternative('Janumet')}
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-xs text-white">Janumet 50/1000mg PO</span>
                                                <span className="bg-amber-500/10 text-amber-400 text-[8px] font-bold px-1.5 py-0.5 rounded border border-amber-500/25 uppercase animate-pulse">
                                                    PA Required
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-450 mt-1">Combination therapy ordered. Copay depends on PA evidence approval.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4 border-t border-white/5">
                                    <button
                                        onClick={handleRunRules}
                                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-500/10 active:scale-95 transition-all"
                                    >
                                        <Sparkles className="h-4 w-4" />
                                        Launch AI Evidence Extraction
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: AI EVIDENCE EXTRACTION */}
                    {currentStep === 2 && (
                        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="bg-[#121418]/65 p-4.5 border-b border-white/5 flex justify-between items-center">
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">Step 2: AI EHR Evidence Collector</span>
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-1 uppercase">
                                    <Activity className="h-3 w-3 text-emerald-400 animate-pulse" /> 3 Citations Harvested
                                </span>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="bg-[#101216] border border-white/5 rounded-xl p-4 flex items-center justify-between gap-4">
                                    <div>
                                        <h4 className="font-extrabold text-xs text-white">Evidence-Linked AI Verification</h4>
                                        <p className="text-[10px] text-slate-455 mt-0.5 leading-normal font-semibold">
                                            InSTinct has scanned the patient's EHR and compiled evidence verifying the eligibility criteria for Janumet.
                                        </p>
                                    </div>
                                    <div className="h-8 w-8 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center font-bold text-xs border border-emerald-500/20">
                                        100%
                                    </div>
                                </div>

                                <div className="space-y-3.5">
                                    <h4 className="font-extrabold text-[10px] text-slate-450 uppercase tracking-widest">Harvested Clinical Citations</h4>
                                    
                                    {/* Citation 1: Metformin Failure */}
                                    <div className="p-4 bg-[#0a0b0d] border border-white/5 rounded-xl space-y-2.5 shadow-inner">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <input 
                                                    type="checkbox" 
                                                    checked={evidenceApproved.metforminFailure} 
                                                    onChange={(e) => setEvidenceApproved(prev => ({ ...prev, metforminFailure: e.target.checked }))}
                                                    className="rounded border-white/10 bg-[#121418] text-indigo-600 focus:ring-0" 
                                                />
                                                <span className="font-bold text-xs text-white uppercase tracking-wider">Step-Therapy trial failure: Metformin</span>
                                            </div>
                                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
                                                CONFIRMED MATCH
                                            </span>
                                        </div>
                                        <p className="text-[10.5px] text-slate-350 leading-relaxed font-mono">
                                            "Metformin trialed and discontinued due to severe gastrointestinal intolerance (diarrhea & severe stomach discomfort)."
                                        </p>
                                        <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
                                            <span>SOURCE: <strong>EHR SOAP NOTE (2026-05-21)</strong></span>
                                            <span className="underline cursor-pointer text-indigo-400 hover:text-indigo-300">View Source File</span>
                                        </div>
                                    </div>

                                    {/* Citation 2: HbA1c Lab Value */}
                                    <div className="p-4 bg-[#0a0b0d] border border-white/5 rounded-xl space-y-2.5 shadow-inner">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <input 
                                                    type="checkbox" 
                                                    checked={evidenceApproved.hba1cLab} 
                                                    onChange={(e) => setEvidenceApproved(prev => ({ ...prev, hba1cLab: e.target.checked }))}
                                                    className="rounded border-white/10 bg-[#121418] text-indigo-600 focus:ring-0" 
                                                />
                                                <span className="font-bold text-xs text-white uppercase tracking-wider">Documented Glycemic Uncontrol (HbA1c &gt; 7.0%)</span>
                                            </div>
                                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
                                                CONFIRMED MATCH
                                            </span>
                                        </div>
                                        <p className="text-[10.5px] text-slate-350 leading-relaxed font-mono">
                                            "HbA1c Lab result value: 8.4% (Elevated glycemic ranges, uncontrolled)."
                                        </p>
                                        <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
                                            <span>SOURCE: <strong>FHIR OBSERVATION DATABANK (2026-05-10)</strong></span>
                                            <span className="underline cursor-pointer text-indigo-400 hover:text-indigo-300">View Lab Report</span>
                                        </div>
                                    </div>

                                    {/* Citation 3: Diagnosis Condition */}
                                    <div className="p-4 bg-[#0a0b0d] border border-white/5 rounded-xl space-y-2.5 shadow-inner">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <input 
                                                    type="checkbox" 
                                                    checked={evidenceApproved.clinicalNotes} 
                                                    onChange={(e) => setEvidenceApproved(prev => ({ ...prev, clinicalNotes: e.target.checked }))}
                                                    className="rounded border-white/10 bg-[#121418] text-indigo-600 focus:ring-0" 
                                                />
                                                <span className="font-bold text-xs text-white uppercase tracking-wider">Active Diagnosis: Type 2 Diabetes Mellitus</span>
                                            </div>
                                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
                                                CONFIRMED MATCH
                                            </span>
                                        </div>
                                        <p className="text-[10.5px] text-slate-350 leading-relaxed font-mono">
                                            "Condition Registry: Type 2 Diabetes Mellitus without complications [ICD-10: E11.9]"
                                        </p>
                                        <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
                                            <span>SOURCE: <strong>FHIR CONDITION REGISTRY (2026-05-21)</strong></span>
                                            <span className="underline cursor-pointer text-indigo-400 hover:text-indigo-300">View Coding Record</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                    <button 
                                        onClick={() => setCurrentStep(1)}
                                        className="text-slate-400 hover:text-white font-bold text-xs"
                                    >
                                        Back to Alert Check
                                    </button>
                                    <button
                                        onClick={handleVerifyEvidence}
                                        disabled={!evidenceApproved.metforminFailure || !evidenceApproved.hba1cLab}
                                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-500/10 active:scale-95 transition-all disabled:opacity-50"
                                    >
                                        Configure Zero-Trust Privacy Moat
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: ZERO-TRUST PRIVACY MOAT */}
                    {currentStep === 3 && (
                        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="bg-[#121418]/65 p-4.5 border-b border-white/5 flex justify-between items-center">
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">Step 3: HIPAA Minimum-Necessary Data Segments</span>
                                <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-1.5 uppercase">
                                    <Lock className="h-3 w-3 text-indigo-400" /> Privacy Moat Active
                                </span>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="bg-indigo-500/5 border border-indigo-500/15 rounded-xl p-4 flex gap-3">
                                    <LockKeyhole className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5 animate-pulse" />
                                    <div>
                                        <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">Attribute-Based PHI Protection (ABAC)</h4>
                                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                                            Do not disclose full patient records to payers or pharmacies. Selectively mask diagnostic history and notes unrelated to Sarah Connor's type-2 diabetes diagnosis to remain HIPAA compliant.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-3.5">
                                        <h5 className="font-bold text-[10px] text-slate-450 uppercase tracking-widest">Medical Record Segmentation Rules</h5>
                                        <div className="space-y-2.5">
                                            {[
                                                { label: "Psychotherapy Notes", desc: "Private clinician dialogue notes (Highly Sensitive)", key: "Psychotherapy Notes" },
                                                { label: "Unrelated Knee MRI Scan", desc: "City Imaging diagnostic report dated 2024-11-10", key: "Unrelated Knee MRI Scan" },
                                                { label: "Patient Demographics & MRN", desc: "Basic identity and member metadata", key: "Patient Demographics & MRN" },
                                                { label: "T2DM Clinical Evidence Package", desc: "HbA1c labs & Metformin trial failure progress notes", key: "T2DM Clinical Evidence Package" }
                                            ].map((sec) => {
                                                const isMasked = maskedSections.includes(sec.key);
                                                return (
                                                    <div 
                                                        key={sec.key} 
                                                        onClick={() => toggleMask(sec.key)}
                                                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                                                            isMasked 
                                                            ? 'bg-rose-500/5 border-rose-500/20 text-rose-350' 
                                                            : 'bg-[#121418]/60 border-white/5 text-slate-300 hover:bg-white/5'
                                                        }`}
                                                    >
                                                        <div>
                                                            <p className="font-bold text-[11px]">{sec.label}</p>
                                                            <p className="text-[9px] text-slate-550 mt-0.5 font-medium">{sec.desc}</p>
                                                        </div>
                                                        <div className="flex items-center gap-1.5">
                                                            {isMasked ? (
                                                                <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 text-rose-400">
                                                                    <EyeOff className="h-3 w-3" /> Masked
                                                                </span>
                                                            ) : (
                                                                <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-emerald-400">
                                                                    <Eye className="h-3 w-3" /> Visible
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Live Redacted Packet Preview */}
                                    <div className="space-y-3.5">
                                        <h5 className="font-bold text-[10px] text-slate-450 uppercase tracking-widest">Segmented JSON Payload Preview</h5>
                                        <div className="bg-[#0a0b0d] border border-white/5 rounded-xl p-4 font-mono text-[9px] leading-relaxed text-slate-400 h-64 overflow-y-auto shadow-inner relative">
                                            <div className="sticky top-0 bg-[#0a0b0d] text-[8px] text-indigo-400 font-bold uppercase tracking-wider border-b border-white/5 pb-1 mb-2.5">
                                                Zero-Trust FHIR Packet Draft
                                            </div>
                                            <pre className="whitespace-pre-wrap">
{`{
  "resourceType": "Bundle",
  "id": "${packet.id}",
  "meta": {
    "security": [{
      "system": "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
      "code": "R"
    }]
  },
  "patient": {
    "reference": "Patient/${packet.patientName.replace(' ', '_')}"
  },
  "clinicalEvidence": [
    {
      "type": "FormularyStepVerification",
      "trial": "${packet.failedAlternative}",
      "outcome": "FailedGIIntolerance",
      "hba1c": "${packet.hba1cValue.split(' ')[0]}"
    }
  ],
  "segmentedData": {
    "psychotherapyNotes": ${maskedSections.includes("Psychotherapy Notes") ? `"[REDACTED - ACCESS_DENIED_MINIMUM_NECESSARY_POLICY]"` : `{"note": "Patient presents with anxiety, referral scheduled..."}`},
    "unrelatedDiagnostics": ${maskedSections.includes("Unrelated Knee MRI Scan") ? `"[REDACTED - PRIVACY_SHIELD_MASK]"` : `{"study": "MRI Knee", "findings": "Ligament intact"}`}
  }
}`}
                                            </pre>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                    <button 
                                        onClick={() => setCurrentStep(2)}
                                        className="text-slate-400 hover:text-white font-bold text-xs"
                                    >
                                        Back to Evidence
                                    </button>
                                    <button
                                        onClick={handleApplyPrivacy}
                                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-500/10 active:scale-95 transition-all"
                                    >
                                        Compile Authorization Packet
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: REVIEW & TRANSMIT */}
                    {currentStep === 4 && (
                        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="bg-[#121418]/65 p-4.5 border-b border-white/5 flex justify-between items-center">
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">Step 4: Transmit & Payer Response Ledger</span>
                                <span className="bg-[#101216] border border-white/5 text-slate-400 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
                                    PACKET READY
                                </span>
                            </div>

                            <div className="p-6 space-y-6">
                                {authResult === null ? (
                                    <div className="space-y-6">
                                        <div className="p-4 bg-[#0a0b0d] border border-white/5 rounded-xl space-y-3 shadow-inner">
                                            <h4 className="font-extrabold text-xs text-white border-b border-white/5 pb-2 uppercase tracking-wider">Authorization Summary Payload</h4>
                                            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                                                <div>
                                                    <span className="text-slate-500 block uppercase text-[9px]">Target Medication</span>
                                                    <span className="text-white font-bold text-[11px]">{packet.drug}</span>
                                                </div>
                                                <div>
                                                    <span className="text-slate-500 block uppercase text-[9px]">Required Step-Trial</span>
                                                    <span className="text-emerald-400 font-bold text-[11px]">{packet.failedAlternative} (Failed)</span>
                                                </div>
                                                <div>
                                                    <span className="text-slate-500 block uppercase text-[9px]">Clinical Evidence</span>
                                                    <span className="text-white font-bold text-[11px]">HbA1c: {packet.hba1cValue.split(' ')[0]}</span>
                                                </div>
                                                <div>
                                                    <span className="text-slate-500 block uppercase text-[9px]">Data Privacy Segmentation</span>
                                                    <span className="text-indigo-400 font-bold text-[11px]">{maskedSections.length} Sections Redacted</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <button
                                                onClick={handleTransmitPacket}
                                                disabled={isTransmitting}
                                                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md shadow-indigo-500/15 flex items-center justify-center gap-2 active:scale-98"
                                            >
                                                {isTransmitting ? (
                                                    <>
                                                        <RefreshCw className="h-4 w-4 animate-spin text-white" />
                                                        Routing Segmented Packet to Payer Gateway...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="h-4 w-4" />
                                                        Transmit Authenticated Packet
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                ) : authResult === 'under_review' ? (
                                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                                        <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-start gap-4 shadow-inner">
                                            <div className="h-9 w-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                                                <RefreshCw className="h-5 w-5 animate-spin" />
                                            </div>
                                            <div>
                                                <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">Payer Review Pending</h4>
                                                <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                                                    The segmented clinical evidence packet has been securely transmitted. BCBS Utilization Review systems are executing automated rules verification...
                                                </p>
                                                <div className="mt-3 text-[10px] text-indigo-400 font-mono flex items-center gap-1.5">
                                                    <span className="h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
                                                    Verifying Step Therapy Failure &amp; Diagnosis Coding
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                                        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-4 shadow-inner">
                                            <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-450 shrink-0">
                                                <CheckCircle className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">Payer Prior Auth Approved</h4>
                                                <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                                                    BCBS's Automated Rules Engine has processed the verified clinical evidence. Prior authorization for <strong className="text-white">Janumet 50/1000mg PO</strong> is approved.
                                                </p>
                                                <div className="mt-3 text-[10px] text-slate-500 font-mono">
                                                    Approval Code: <strong className="text-white font-mono">PA-BCBS-REQ-2024-001</strong> • Expiry: <strong>2027-05-22</strong>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status router timeline */}
                                        <div className="p-4.5 bg-[#0a0b0d] border border-white/5 rounded-xl space-y-4 shadow-inner">
                                            <h5 className="font-extrabold text-[10px] text-slate-450 uppercase tracking-widest">Cross-Stakeholder Handoff Trail</h5>
                                            
                                            <div className="space-y-3">
                                                {[
                                                    { icon: FileSignature, title: "Clean Prescribing Alert Cleared", status: "completed", desc: "Step therapy rules passed based on clinical notes verification" },
                                                    { icon: Lock, title: "Zero-Trust Payload Masking Compiled", status: "completed", desc: "Psychotherapy notes and MRI details redacted from transmission payload" },
                                                    { icon: Shield, title: "Payer Approval Logged", status: "completed", desc: "BCBS portal returned instant approval (Code #PA-BCBS-REQ-2024-001)" },
                                                    { icon: Pill, title: "Prescription Transmitted to Pharmacy", status: "pending", desc: "Janumet approval code appended to prescription, routed to CVS Pharmacy (#5091)" }
                                                ].map((t, idx) => (
                                                    <div key={idx} className="flex gap-3">
                                                        <div className="flex flex-col items-center">
                                                            <div className={`h-6 w-6 rounded-lg flex items-center justify-center border ${
                                                                t.status === 'completed' 
                                                                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-450' 
                                                                : 'bg-[#121418] border-white/5 text-slate-550'
                                                            }`}>
                                                                <t.icon className="h-3.5 w-3.5" />
                                                            </div>
                                                            {idx < 3 && <div className="w-0.5 h-6 bg-white/5 my-1" />}
                                                        </div>
                                                        <div className="text-xs">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-bold text-slate-200">{t.title}</span>
                                                                {t.status === 'completed' ? (
                                                                    <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1 rounded font-bold uppercase">Done</span>
                                                                ) : (
                                                                    <span className="text-[8px] bg-amber-500/15 border border-amber-550/20 text-amber-400 px-1 rounded font-bold uppercase animate-pulse">Routing</span>
                                                                )}
                                                            </div>
                                                            <p className="text-[9.5px] text-slate-450 mt-0.5 font-medium leading-relaxed">{t.desc}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex justify-end pt-4 border-t border-white/5">
                                            <button 
                                                onClick={handleReset}
                                                className="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold transition-all"
                                            >
                                                Simulate Next Prescription
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT SIDE: LIVE GRAPHS & COMPLIANCE STATS */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    
                    {/* strategic visualizations selectors */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5">
                        <div className="bg-[#121418]/65 p-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Network className="h-4 w-4 text-indigo-400" />
                                <span className="font-extrabold text-xs text-white uppercase tracking-wider">Strategic Product Graphs</span>
                            </div>
                            <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded text-[8px] font-bold uppercase">
                                Realtime
                            </span>
                        </div>

                        <div className="p-4 space-y-2">
                            {[
                                { id: 'workflow', label: '1. Workflow Graph', desc: 'Rx request to pharmacy fill path' },
                                { id: 'policy', label: '2. Policy Graph', desc: 'Formulary medical necessity checks' },
                                { id: 'access', label: '3. Access-Control Graph', desc: 'HIPAA minimum-necessary PHI masking' }
                            ].map(g => (
                                <button
                                    key={g.id}
                                    onClick={() => setSelectedGraph(g.id as any)}
                                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                                        selectedGraph === g.id 
                                        ? 'bg-[#15171f] border-indigo-500/40 shadow-sm' 
                                        : 'bg-white/[0.01] border-white/5 hover:bg-white/[0.03] text-slate-400 hover:text-slate-250'
                                    }`}
                                >
                                    <p className={`font-bold text-xs ${selectedGraph === g.id ? 'text-indigo-400' : 'text-slate-350'}`}>{g.label}</p>
                                    <p className="text-[9.5px] text-slate-500 mt-0.5 font-medium">{g.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* GRAPH DISPLAY PANEL */}
                    <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-md p-5 space-y-4">
                        
                        {/* 1. WORKFLOW GRAPH VISUALIZATION */}
                        {selectedGraph === 'workflow' && (
                            <div className="space-y-4 animate-in fade-in duration-300">
                                <h5 className="font-extrabold text-[10px] text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">
                                    Clean Rx Handoff Workflow Graph
                                </h5>

                                <div className="space-y-3.5 font-mono text-[9px] relative pl-4 border-l border-white/10 ml-2">
                                    <div className="relative">
                                        <div className="absolute top-1.5 -left-6.5 w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 text-[8px] font-bold">1</div>
                                        <div className="text-white font-bold">Prescription Ordered</div>
                                        <div className="text-slate-500 mt-0.5 leading-relaxed">Janumet ordered inside LegacyHealth EHR. InSTinct intercept alert triggered.</div>
                                    </div>
                                    
                                    <div className="relative">
                                        <div className="absolute top-1.5 -left-6.5 w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 text-[8px] font-bold">2</div>
                                        <div className="text-white font-bold">Payer Check (Da Vinci CRD)</div>
                                        <div className="text-slate-500 mt-0.5 leading-relaxed">System queries BCBS coverage criteria. PA required warning returned.</div>
                                    </div>

                                    <div className="relative">
                                        <div className={`absolute top-1.5 -left-6.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${
                                            currentStep > 2 ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-glow-indigo-light animate-pulse'
                                        }`}>3</div>
                                        <div className="text-white font-bold">AI Evidence Packet Build</div>
                                        <div className="text-slate-500 mt-0.5 leading-relaxed">Failed metformin notes and HbA1c observations linked with zero-trust masking filters.</div>
                                    </div>

                                    <div className="relative">
                                        <div className={`absolute top-1.5 -left-6.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${
                                            currentStep === 4 && authResult ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-white/10 text-slate-550'
                                        }`}>4</div>
                                        <div className="text-white font-bold">Fulfillment Delivery</div>
                                        <div className="text-slate-500 mt-0.5 leading-relaxed">Clean approval code appended to prescription, routed to patient pharmacy.</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. POLICY GRAPH VISUALIZATION */}
                        {selectedGraph === 'policy' && (
                            <div className="space-y-4 animate-in fade-in duration-300">
                                <h5 className="font-extrabold text-[10px] text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">
                                    Payer Formulary & Clinical Rule Trees
                                </h5>

                                <div className="p-3 bg-[#0a0b0d] border border-white/5 rounded-xl space-y-3 font-mono text-[9px] shadow-inner">
                                    <div className="flex justify-between items-center text-[8px] text-[#ff5a1f] font-bold border-b border-white/5 pb-1 uppercase">
                                        <span>Rule node ID</span>
                                        <span>STATUS</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Payer_Formulary_BCBS</span>
                                            <span className="text-emerald-400 font-bold">Passed</span>
                                        </div>
                                        <div className="flex justify-between pl-2">
                                            <span className="text-slate-500">└─ TargetMed_Janumet</span>
                                            <span className="text-amber-400 font-bold">Prior Auth Required</span>
                                        </div>
                                        <div className="flex justify-between pl-4">
                                            <span className="text-slate-550">├─ StepTherapy_Failure_Metformin</span>
                                            <span className="text-emerald-400 font-bold">{evidenceApproved.metforminFailure ? "MATCHED (GI intolerance)" : "PENDING CHECK"}</span>
                                        </div>
                                        <div className="flex justify-between pl-4">
                                            <span className="text-slate-550">└─ GlycemicStatus_Uncontrolled</span>
                                            <span className="text-emerald-400 font-bold">{evidenceApproved.hba1cLab ? "MATCHED (HbA1c 8.4%)" : "PENDING CHECK"}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-[9.5px] text-slate-450 leading-relaxed font-semibold">
                                    InSTinct translates complex rules into structured FHIR-based queries matching clinical observations.
                                </div>
                            </div>
                        )}

                        {/* 3. ACCESS-CONTROL GRAPH VISUALIZATION */}
                        {selectedGraph === 'access' && (
                            <div className="space-y-4 animate-in fade-in duration-300">
                                <h5 className="font-extrabold text-[10px] text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">
                                    Zero-Trust Stakeholder Access Grid
                                </h5>

                                <div className="overflow-hidden border border-white/5 rounded-xl bg-[#0a0b0d] shadow-inner text-[9.5px] font-mono">
                                    <table className="w-full text-left">
                                        <thead className="bg-[#121418]/50 text-[8px] text-slate-500 uppercase border-b border-white/5">
                                            <tr>
                                                <th className="p-2">Role</th>
                                                <th className="p-2">Rx Details</th>
                                                <th className="p-2">Diab. Note</th>
                                                <th className="p-2">Psych Note</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-slate-350">
                                            <tr>
                                                <td className="p-2 font-bold text-white">Doctor</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 font-bold text-white">Coder</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                                <td className="p-2 text-rose-500">Masked</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 font-bold text-white">Payer</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                                <td className="p-2 text-emerald-450">Only Citation</td>
                                                <td className="p-2 text-rose-500">Redacted</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 font-bold text-white">Pharmacy</td>
                                                <td className="p-2 text-emerald-450">Full</td>
                                                <td className="p-2 text-rose-500">None</td>
                                                <td className="p-2 text-rose-500">None</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="text-[9.5px] text-slate-450 leading-relaxed font-semibold">
                                    The Privacy Moat dynamically redacts the FHIR bundle depending on recipient role and minimum-necessary rules.
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
