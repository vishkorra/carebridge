import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockEHRService } from '../services/MockEHRService';
import type { FHIRPatient, FHIRCondition } from '../types/fhir';
import { InSTinctOverlay } from '../components/InSTinctOverlay';
import { useApp } from '../context/AppContext';
import { 
    Activity, 
    Plus, 
    Database, 
    Calendar, 
    Pill, 
    ClipboardList, 
    Thermometer, 
    Heart, 
    Save, 
    Terminal, 
    FileSpreadsheet,
    FlaskConical,
    AlertCircle,
    Sparkles
} from 'lucide-react';

const service = new MockEHRService();

export function MockEHRPage() {
    const navigate = useNavigate();
    const { codingEncounters, updateCodingNotes } = useApp();
    const encounter = codingEncounters[0];
    const [patient, setPatient] = useState<FHIRPatient | null>(null);
    const [conditions, setConditions] = useState<FHIRCondition[]>([]);
    const [activeTab, setActiveTab] = useState('chart');
    const [orders, setOrders] = useState<string[]>(['Lisinopril 10mg PO Daily']);
    const [showOrderDropdown, setShowOrderDropdown] = useState(false);
    const [paAdvisoryOpen, setPaAdvisoryOpen] = useState(false);
    const [subjectiveNote, setSubjectiveNote] = useState(
        encounter?.subjective || "Patient Sarah Connor presents for follow-up of hypertension. Reports good adherence to Lisinopril 10mg. Reports mild stomach discomfort and diarrhea when Metformin was trialed. Discussed Metformin discontinuation."
    );
    const [assessmentNote, setAssessmentNote] = useState(
        encounter?.assessment || "1. Essential primary hypertension (I10) - Controlled on Lisinopril.\n2. Type 2 Diabetes Mellitus (E11.9) - Metformin trialed and discontinued due to severe gastrointestinal intolerance. Plan to initiate combination Janumet therapy to improve glycemic control while mitigating side effects. Prior Authorization required."
    );
    const [savingNote, setSavingNote] = useState(false);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'info'; visible: boolean }>({
        message: '',
        type: 'success',
        visible: false
    });

    useEffect(() => {
        const loadData = async () => {
            const p = await service.getPatient('P-101');
            const c = await service.getActiveConditions('P-101');
            setPatient(p);
            setConditions(c);
        };
        loadData();
    }, []);

    const showToast = (message: string, type: 'success' | 'info' = 'success') => {
        setToast({ message, type, visible: true });
        setTimeout(() => {
            setToast(prev => ({ ...prev, visible: false }));
        }, 4000);
    };

    const handleOverlayAction = (action: string) => {
        if (action === 'order_flu_shot') {
            setOrders(prev => [...prev, 'Influenza Vaccine (0.5mL) IM']);
            setActiveTab('orders'); // Switch tab to orders
            showToast("InSTinct: Auto-filled order for Influenza Vaccine.");
        } else if (action === 'check_eligibility') {
            showToast("Redirecting to InSTinct Clean Rx Engine...", "info");
            setTimeout(() => {
                navigate('/prescribe-engine');
            }, 1000);
        }
    };

    const handleSaveNote = () => {
        setSavingNote(true);
        setTimeout(() => {
            updateCodingNotes('ENC-4029', subjectiveNote, assessmentNote);
            setSavingNote(false);
            showToast("Progress notes updated and synced to FHIR Server.");
        }, 1200);
    };

    const handleAddOrder = (medName: string) => {
        setOrders(prev => [...prev, medName]);
        setShowOrderDropdown(false);
        if (medName.includes('Janumet')) {
            setPaAdvisoryOpen(true);
            showToast("InSTinct Alert: Prior Auth requirement detected for Janumet.", "info");
        } else {
            showToast(`Signed EHR order for ${medName.split(' ')[0]}.`);
        }
    };

    if (!patient) return (
        <div className="h-96 flex flex-col items-center justify-center text-slate-500 font-mono text-xs gap-3">
            <Database className="h-8 w-8 text-cyan-400 animate-spin" />
            <span className="font-bold tracking-wider text-slate-400">CONNECTING SECURE EHR DATABANK...</span>
            <span className="text-[10px] text-slate-500">LegacyHealth v4.2.1-RELEASE</span>
        </div>
    );

    return (
        <div className="font-sans text-xs text-slate-350 pb-12 select-none relative">
            {/* Ambient background glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/2 rounded-full filter blur-[120px] pointer-events-none" />

            {/* Custom Toast Alert */}
            {toast.visible && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#121418] border border-cyan-500/30 text-white px-4 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <Terminal className="h-4 w-4 text-cyan-400 shrink-0 animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider">{toast.message}</span>
                </div>
            )}

            {/* Legacy Health Desktop Header */}
            <div className="glass-panel text-white border-b border-white/5 shadow-md p-3.5 flex justify-between items-center px-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-7 w-7 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center font-extrabold text-sm tracking-tight text-cyan-400 shadow-sm">LH</div>
                        <span className="font-extrabold tracking-wider text-sm uppercase text-white">LegacyHealth EHR</span>
                    </div>
                    <span className="bg-white/5 px-2 py-0.5 rounded-md font-mono text-[9px] text-slate-400 border border-white/5">
                        v4.2.1 • SECURE-NODE
                    </span>
                </div>
                <div className="flex items-center gap-6 font-mono text-[9px] text-slate-400">
                    <span>UNIT: <strong className="text-white font-bold">AMB-CLINIC-1</strong></span>
                    <span>|</span>
                    <span>USER: <strong className="text-white font-bold">DR. M. SMITH, MD</strong></span>
                    <span>|</span>
                    <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                        <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
                        SYS ACTIVE
                    </span>
                </div>
            </div>

            {/* Patient Clinical Banner */}
            <div className="glass-card text-white p-5 px-6 grid grid-cols-2 md:grid-cols-6 gap-4 border-b border-white/5 relative overflow-hidden shadow-inner">
                <div className="md:col-span-2 space-y-0.5 border-r border-white/5 pr-4">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-extrabold">Patient Name</span>
                    <h2 className="font-extrabold text-base text-white tracking-tight leading-none pt-0.5 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        {patient.name[0].family.toUpperCase()}, {patient.name[0].given.join(' ').toUpperCase()}
                    </h2>
                </div>
                <div className="space-y-0.5 border-r border-white/5 pr-4">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">DOB / Age</span>
                    <p className="font-mono text-slate-300 text-xs font-semibold pt-0.5">{patient.birthDate} (42y)</p>
                </div>
                <div className="space-y-0.5 border-r border-white/5 pr-4">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Chart No / MRN</span>
                    <p className="font-mono text-slate-300 text-xs font-semibold pt-0.5">{patient.id}</p>
                </div>
                <div className="space-y-0.5 border-r border-white/5 pr-4">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Sex</span>
                    <p className="text-slate-300 text-xs font-semibold pt-0.5">{patient.gender.toUpperCase()}</p>
                </div>
                <div className="space-y-0.5">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Allergies</span>
                    <p className="text-rose-450 font-extrabold pt-0.5 tracking-wide">NKDA</p>
                </div>
            </div>

            {/* Clinic Tabs Interface */}
            <div className="border-b border-white/5 flex gap-2 px-6 pt-3.5 bg-white/[0.02] backdrop-blur-sm">
                {[
                    { id: 'chart', name: 'Chart Summary', icon: ClipboardList },
                    { id: 'encounters', name: 'Encounters', icon: Calendar },
                    { id: 'medications', name: 'Medications', icon: Pill },
                    { id: 'orders', name: 'Clinical Orders', icon: FileSpreadsheet },
                    { id: 'labs', name: 'Lab Results', icon: FlaskConical }
                ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold border-t border-l border-r flex items-center gap-1.5 transition-all relative ${
                                isActive
                                ? 'bg-[#121418] text-cyan-400 border-white/5 mb-[-1px] pb-3 z-10 shadow-[0_-4px_12px_rgba(6,182,212,0.03)]'
                                : 'bg-transparent text-slate-400 border-transparent hover:bg-white/2 hover:text-white'
                            }`}
                        >
                            <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                            {tab.name}
                        </button>
                    );
                })}
            </div>

            {/* Desktop Work Area */}
            <div className="p-4 px-6 grid grid-cols-12 gap-6 relative z-10">
                
                {/* Left Column: Problem List & Vitals */}
                <div className="col-span-12 lg:col-span-3 space-y-6">
                    {/* Problem list panel */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md border border-white/5 hover:border-cyan-500/10 transition-all duration-300">
                        <div className="bg-[#121418]/60 p-3.5 px-4 border-b border-white/5 font-extrabold text-slate-405 flex justify-between items-center uppercase tracking-wider">
                            <span>Problem List (ICD-10)</span>
                            <Plus className="h-4 w-4 text-slate-500 cursor-pointer hover:text-white transition-colors" />
                        </div>
                        <ul className="divide-y divide-white/5">
                            {conditions.map(c => (
                                <li key={c.id} className="p-3.5 px-4 hover:bg-white/2 transition-colors">
                                    <div className="font-bold text-white leading-snug">{c.code.coding[0].display}</div>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-1.5">
                                        <span className="bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20 uppercase font-semibold">{c.code.coding[0].code}</span>
                                        <span>•</span>
                                        <span className="capitalize text-slate-550">{c.clinicalStatus}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Vitals panel */}
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-md p-4.5 space-y-4 border border-white/5 hover:border-cyan-500/10 transition-all duration-300">
                        <h4 className="font-extrabold text-slate-400 uppercase tracking-wider border-b border-white/5 pb-2 flex items-center justify-between">
                            <span>Recent Vitals</span>
                            <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 bg-[#121418]/40 rounded-xl border border-white/5 flex flex-col justify-center shadow-sm hover:border-cyan-500/20 transition-all">
                                <span className="text-[9px] text-slate-500 font-bold uppercase">Blood Pressure</span>
                                <span className="text-sm font-extrabold text-white mt-1">138 / 88 mmHg</span>
                                <span className="text-[9px] text-[#ff5a1f] font-semibold mt-1">Stage 1 Pre-HTN</span>
                            </div>
                            <div className="p-3 bg-[#121418]/40 rounded-xl border border-white/5 flex flex-col justify-center shadow-sm hover:border-rose-500/20 transition-all">
                                <span className="text-[9px] text-slate-500 font-bold uppercase">Heart Rate</span>
                                <span className="text-sm font-extrabold text-white mt-1 flex items-center gap-1.5">
                                    <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                                    72 bpm
                                </span>
                                <span className="text-[9px] text-emerald-400 font-semibold mt-1">Normal Sinus</span>
                            </div>
                            <div className="p-3 bg-[#121418]/40 rounded-xl border border-white/5 flex flex-col justify-center shadow-sm hover:border-blue-500/20 transition-all">
                                <span className="text-[9px] text-slate-500 font-bold uppercase">Temperature</span>
                                <span className="text-sm font-extrabold text-white mt-1 flex items-center gap-1.5">
                                    <Thermometer className="h-3.5 w-3.5 text-cyan-400" />
                                    98.6 °F
                                </span>
                                <span className="text-[9px] text-emerald-400 font-semibold mt-1">Normal</span>
                            </div>
                            <div className="p-3 bg-[#121418]/40 rounded-xl border border-white/5 flex flex-col justify-center shadow-sm hover:border-emerald-500/20 transition-all">
                                <span className="text-[9px] text-slate-500 font-bold uppercase">SpO2 Level</span>
                                <span className="text-sm font-extrabold text-white mt-1 flex items-center gap-1.5">
                                    <Activity className="h-3.5 w-3.5 text-emerald-400" />
                                    99 %
                                </span>
                                <span className="text-[9px] text-emerald-400 font-semibold mt-1">Room Air</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Tab Work Area */}
                <div className="col-span-12 lg:col-span-9 glass-panel rounded-2xl shadow-md min-h-[550px] p-6 border border-white/5 hover:border-cyan-500/10 transition-all duration-300">
                    
                    {/* TAB: CHART SUMMARY */}
                    {activeTab === 'chart' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-white/5 pb-3.5">
                                <div>
                                    <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                                        <ClipboardList className="h-4 w-4 text-cyan-400" />
                                        Outpatient Progress Note
                                    </h3>
                                    <p className="text-[10px] text-slate-450 font-semibold mt-0.5">Service Date: {new Date().toLocaleDateString()} • Provider: Smith, Marcus MD</p>
                                </div>
                                <button
                                    onClick={handleSaveNote}
                                    disabled={savingNote}
                                    className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-xl text-[10px] font-bold shadow-md shadow-cyan-500/10 transition-all flex items-center gap-1.5 disabled:opacity-60 active:scale-95 border border-cyan-500/10"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    {savingNote ? "Saving Note..." : "Save Note"}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-[9px] font-extrabold text-slate-455 uppercase tracking-widest">
                                        Subjective / Chief Complaint
                                    </label>
                                    <textarea 
                                        value={subjectiveNote}
                                        onChange={(e) => setSubjectiveNote(e.target.value)}
                                        className="w-full border border-white/5 rounded-xl p-3.5 text-xs h-44 font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-400 leading-relaxed bg-[#0b0c0e] text-[#f3f4f6] shadow-inner"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-[9px] font-extrabold text-slate-455 uppercase tracking-widest">
                                        Assessment & Clinical Plan
                                    </label>
                                    <textarea 
                                        value={assessmentNote}
                                        onChange={(e) => setAssessmentNote(e.target.value)}
                                        className="w-full border border-white/5 rounded-xl p-3.5 text-xs h-44 font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-400 leading-relaxed bg-[#0b0c0e] text-[#f3f4f6] shadow-inner"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB: ENCOUNTERS */}
                    {activeTab === 'encounters' && (
                        <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-white border-b border-white/5 pb-3">Encounter History</h3>
                            <div className="overflow-hidden border border-white/5 rounded-xl shadow-sm bg-[#121418]/30">
                                <table className="w-full text-left">
                                    <thead className="bg-[#121418]/50 text-[10px] text-slate-400 font-bold uppercase border-b border-white/5">
                                        <tr>
                                            <th className="p-3.5 px-4">Visit Date</th>
                                            <th className="p-3.5">Class</th>
                                            <th className="p-3.5">Reason</th>
                                            <th className="p-3.5">Provider</th>
                                            <th className="p-3.5 text-right px-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 text-slate-300 font-medium">
                                        <tr className="hover:bg-white/2 transition-colors">
                                            <td className="p-3.5 px-4 font-mono text-cyan-400">2026-05-21</td>
                                            <td className="p-3.5">Ambulatory (Outpatient)</td>
                                            <td className="p-3.5">Hypertension follow-up & Diabetes therapy review</td>
                                            <td className="p-3.5">Dr. Marcus Smith, MD</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md font-bold border border-emerald-500/20 text-[10px]">Finished</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/2 transition-colors">
                                            <td className="p-3.5 px-4 font-mono text-cyan-400">2025-10-10</td>
                                            <td className="p-3.5">Ambulatory (Outpatient)</td>
                                            <td className="p-3.5">Annual physical & basic blood panel collection</td>
                                            <td className="p-3.5">Dr. Marcus Smith, MD</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md font-bold border border-emerald-500/20 text-[10px]">Finished</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB: MEDICATIONS */}
                    {activeTab === 'medications' && (
                        <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-white border-b border-white/5 pb-3">Active Prescription Log</h3>
                            <div className="overflow-hidden border border-white/5 rounded-xl shadow-sm bg-[#121418]/30">
                                <table className="w-full text-left">
                                    <thead className="bg-[#121418]/50 text-[10px] text-slate-400 font-bold uppercase border-b border-white/5">
                                        <tr>
                                            <th className="p-3.5 px-4">Medication Name</th>
                                            <th className="p-3.5">Dosage & Sig</th>
                                            <th className="p-3.5">Date Initiated</th>
                                            <th className="p-3.5 text-right px-4">Coverage Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 text-slate-350 font-medium font-mono text-[11px]">
                                        <tr className="hover:bg-white/2 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-white font-sans">Lisinopril 10mg PO</td>
                                            <td className="p-3.5">Take 1 tablet daily by mouth for HTN</td>
                                            <td className="p-3.5">2025-10-10</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md font-bold border border-emerald-500/20 font-sans text-[10px]">ACTIVE</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/2 text-slate-500 transition-colors">
                                            <td className="p-3.5 px-4 font-sans line-through">Metformin 500mg PO</td>
                                            <td className="p-3.5 line-through">Take 1 tablet twice daily with meals</td>
                                            <td className="p-3.5">2026-04-12</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-white/5 text-slate-500 px-2 py-0.5 rounded-md font-bold border border-white/5 uppercase font-sans text-[10px]">DISCONTINUED</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/2 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-cyan-400 font-sans">Janumet 50/1000mg PO</td>
                                            <td className="p-3.5">Take 1 tablet daily by mouth with dinner</td>
                                            <td className="p-3.5">2026-05-21</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-md font-bold border border-amber-500/20 font-sans text-[10px] animate-pulse">PENDING AUTH</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB: ORDERS */}
                    {activeTab === 'orders' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-white/5 pb-3 relative">
                                <h3 className="font-extrabold text-sm text-white">EHR Active Clinical Orders</h3>
                                <div className="relative">
                                    <button 
                                        onClick={() => setShowOrderDropdown(!showOrderDropdown)}
                                        className="border border-white/10 text-slate-200 hover:bg-white/5 hover:text-white px-3 py-1.5 rounded-xl text-[10px] font-bold shadow-sm transition-all flex items-center gap-1 bg-white/2 animate-in fade-in"
                                    >
                                        <Plus className="h-3.5 w-3.5 text-cyan-400" />
                                        New Order Entry
                                    </button>

                                    {showOrderDropdown && (
                                        <div className="absolute right-0 mt-2 w-56 bg-[#121418] border border-white/10 rounded-xl shadow-2xl p-2 z-45 space-y-0.5 animate-in fade-in slide-in-from-top-2 duration-200">
                                            <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold px-2.5 py-1">Medication List</p>
                                            <button 
                                                onClick={() => handleAddOrder('Lisinopril 10mg PO Daily')}
                                                className="w-full text-left text-[10px] text-slate-350 hover:bg-white/5 p-2 rounded-lg font-mono"
                                            >
                                                Lisinopril 10mg PO Daily
                                            </button>
                                            <button 
                                                onClick={() => handleAddOrder('Metformin 500mg PO Twice Daily')}
                                                className="w-full text-left text-[10px] text-slate-350 hover:bg-white/5 p-2 rounded-lg font-mono"
                                            >
                                                Metformin 500mg PO Twice Daily
                                            </button>
                                            <button 
                                                onClick={() => handleAddOrder('Janumet 50/1000mg PO Daily')}
                                                className="w-full text-left text-[10px] text-amber-400 hover:bg-white/5 p-2 rounded-lg font-mono flex items-center justify-between"
                                            >
                                                <span>Janumet 50/1000mg PO Daily</span>
                                                <span className="text-[7px] bg-red-500/10 border border-red-500/20 text-red-400 px-1 rounded font-bold uppercase">PA Required</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Prior Auth Advisory Box when ordering Janumet */}
                            {paAdvisoryOpen && (
                                <div className="p-4 bg-[#221214] border border-red-500/20 rounded-2xl space-y-3 animate-in fade-in duration-300">
                                    <div className="flex justify-between items-start">
                                        <div className="flex gap-2.5">
                                            <AlertCircle className="h-4.5 w-4.5 text-red-400 shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">InSTinct PA Advisory</h4>
                                                <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">
                                                    Formulary checks confirm that <strong className="text-white">Janumet 50/1000mg PO</strong> requires prior authorization. Trial and failure of generic <strong className="text-emerald-450">Metformin</strong> is required.
                                                </p>
                                            </div>
                                        </div>
                                        <button onClick={() => setPaAdvisoryOpen(false)} className="text-slate-500 hover:text-white font-bold text-xs">✕</button>
                                    </div>
                                    <div className="flex gap-2 justify-end">
                                        <button 
                                            onClick={() => setPaAdvisoryOpen(false)} 
                                            className="px-3 py-1.5 border border-white/5 text-slate-400 hover:text-white rounded-lg text-[9px] font-bold"
                                        >
                                            Dismiss Alert
                                        </button>
                                        <button 
                                            onClick={() => navigate('/prescribe-engine')} 
                                            className="bg-red-650 hover:bg-red-600 text-white font-bold text-[9px] uppercase px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md shadow-red-500/15 active:scale-95 transition-all"
                                        >
                                            <Sparkles className="h-3.5 w-3.5" />
                                            Launch AI PA Builder
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="overflow-hidden border border-white/5 rounded-xl shadow-sm bg-[#121418]/30">
                                <table className="w-full text-left">
                                    <thead className="bg-[#121418]/50 text-[10px] text-slate-400 font-bold uppercase border-b border-white/5">
                                        <tr>
                                            <th className="p-3.5 px-4">Ordered Care Service</th>
                                            <th className="p-3.5">Ordering Provider</th>
                                            <th className="p-3.5">Status</th>
                                            <th className="p-3.5 text-right px-4">Timestamp</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 text-slate-350 font-medium">
                                        {orders.map((order, idx) => (
                                            <tr key={idx} className="hover:bg-white/2 font-mono text-[11px] animate-in fade-in duration-300 transition-colors">
                                                <td className="p-3.5 px-4 font-bold text-white font-sans">{order}</td>
                                                <td className="p-3.5">Dr. Marcus Smith, MD</td>
                                                <td className="p-3.5 text-slate-400 font-sans">
                                                    <span className="flex items-center gap-1.5 text-emerald-450 font-semibold">
                                                        <span className="h-1.5 w-1.5 bg-emerald-450 rounded-full animate-pulse" />
                                                        Signed & Sent
                                                    </span>
                                                </td>
                                                <td className="p-3.5 text-right text-slate-500 font-sans px-4">{new Date().toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB: LABS */}
                    {activeTab === 'labs' && (
                        <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-white border-b border-white/5 pb-3">FHIR Labs Registry</h3>
                            <div className="overflow-hidden border border-white/5 rounded-xl shadow-sm bg-[#121418]/30">
                                <table className="w-full text-left">
                                    <thead className="bg-[#121418]/50 text-[10px] text-slate-400 font-bold uppercase border-b border-white/5">
                                        <tr>
                                            <th className="p-3.5 px-4">Lab Diagnostic Profile</th>
                                            <th className="p-3.5">Requesting Clinic</th>
                                            <th className="p-3.5">Clinical Specimen</th>
                                            <th className="p-3.5 text-right px-4">Result Details</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 text-slate-350 font-medium font-mono text-[11px]">
                                        <tr className="hover:bg-white/2 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-white font-sans">Lipid Panel, Serum</td>
                                            <td className="p-3.5">City Health Outpatient</td>
                                            <td className="p-3.5">Blood Venipuncture</td>
                                            <td className="p-3.5 text-right px-4 text-[#ff5a1f] font-bold">4 values flagged high</td>
                                        </tr>
                                        <tr className="hover:bg-white/2 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-white font-sans">Comprehensive Metabolic Panel (CMP)</td>
                                            <td className="p-3.5">City Health Outpatient</td>
                                            <td className="p-3.5">Blood Venipuncture</td>
                                            <td className="p-3.5 text-right px-4 text-emerald-400 font-bold">All values normal</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Float Overlay Widget Mock */}
            <InSTinctOverlay onAction={handleOverlayAction} />
        </div>
    );
}
