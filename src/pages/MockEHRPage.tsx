import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockEHRService } from '../services/MockEHRService';
import type { FHIRPatient, FHIRCondition } from '../types/fhir';
import { CareBridgeOverlay } from '../components/CareBridgeOverlay';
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
    FlaskConical
} from 'lucide-react';

const service = new MockEHRService();

export function MockEHRPage() {
    const navigate = useNavigate();
    const [patient, setPatient] = useState<FHIRPatient | null>(null);
    const [conditions, setConditions] = useState<FHIRCondition[]>([]);
    const [activeTab, setActiveTab] = useState('chart');
    const [orders, setOrders] = useState<string[]>(['Lisinopril 10mg PO Daily']);
    const [subjectiveNote, setSubjectiveNote] = useState(
        "Patient Sarah Connor presents for follow-up of hypertension. Reports good adherence to Lisinopril 10mg. Reports mild stomach discomfort and diarrhea when Metformin was trialed. Discussed Metformin discontinuation."
    );
    const [assessmentNote, setAssessmentNote] = useState(
        "1. Essential primary hypertension (I10) - Controlled on Lisinopril.\n2. Type 2 Diabetes Mellitus (E11.9) - Metformin trialed and discontinued due to severe gastrointestinal intolerance. Plan to initiate combination Janumet therapy to improve glycemic control while mitigating side effects. Prior Authorization required."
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
            showToast("CareBridge: Auto-filled order for Influenza Vaccine.");
        } else if (action === 'check_eligibility') {
            showToast("Redirecting to CareBridge 270 Eligibility Checker...", "info");
            setTimeout(() => {
                navigate('/eligibility');
            }, 1000);
        }
    };

    const handleSaveNote = () => {
        setSavingNote(true);
        setTimeout(() => {
            setSavingNote(false);
            showToast("Progress notes updated and synced to FHIR Server.");
        }, 1200);
    };

    if (!patient) return (
        <div className="min-h-screen bg-mesh-grid-light flex flex-col items-center justify-center text-slate-500 font-mono text-xs gap-3">
            <Database className="h-8 w-8 text-cyan-600 animate-spin" />
            <span className="font-bold tracking-wider text-slate-600">CONNECTING SECURE EHR DATABANK...</span>
            <span className="text-[10px] text-slate-400">LegacyHealth v4.2.1-RELEASE</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-mesh-grid-light font-sans text-xs text-slate-700 pb-12 select-none relative">
            {/* Ambient background glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full filter blur-[120px] pointer-events-none" />

            {/* Custom Toast Alert */}
            {toast.visible && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-white border border-cyan-500/30 text-slate-800 px-4 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <Terminal className="h-4 w-4 text-cyan-600 shrink-0 animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider">{toast.message}</span>
                </div>
            )}

            {/* Legacy Health Desktop Header */}
            <div className="glass-panel-light text-slate-800 border-b border-slate-200/80 shadow-md p-3.5 flex justify-between items-center px-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-7 w-7 bg-cyan-50 border border-cyan-200 rounded-lg flex items-center justify-center font-extrabold text-sm tracking-tight text-cyan-700 shadow-sm">LH</div>
                        <span className="font-extrabold tracking-wider text-sm uppercase text-slate-800">LegacyHealth EHR</span>
                    </div>
                    <span className="bg-slate-100/80 px-2 py-0.5 rounded-md font-mono text-[9px] text-slate-500 border border-slate-200">
                        v4.2.1 • SECURE-NODE
                    </span>
                </div>
                <div className="flex items-center gap-6 font-mono text-[9px] text-slate-500">
                    <span>UNIT: <strong className="text-slate-800 font-bold">AMB-CLINIC-1</strong></span>
                    <span>|</span>
                    <span>USER: <strong className="text-slate-800 font-bold">DR. M. SMITH, MD</strong></span>
                    <span>|</span>
                    <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                        <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
                        SYS ACTIVE
                    </span>
                </div>
            </div>

            {/* Patient Clinical Banner */}
            <div className="glass-card-light text-slate-800 p-5 px-6 grid grid-cols-2 md:grid-cols-6 gap-4 border-b border-slate-200/60 relative overflow-hidden shadow-inner">
                <div className="md:col-span-2 space-y-0.5 border-r border-slate-200 pr-4">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold">Patient Name</span>
                    <h2 className="font-extrabold text-base text-slate-800 tracking-tight leading-none pt-0.5 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                        {patient.name[0].family.toUpperCase()}, {patient.name[0].given.join(' ').toUpperCase()}
                    </h2>
                </div>
                <div className="space-y-0.5 border-r border-slate-200 pr-4">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">DOB / Age</span>
                    <p className="font-mono text-slate-700 text-xs font-semibold pt-0.5">{patient.birthDate} (42y)</p>
                </div>
                <div className="space-y-0.5 border-r border-slate-200 pr-4">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Chart No / MRN</span>
                    <p className="font-mono text-slate-700 text-xs font-semibold pt-0.5">{patient.id}</p>
                </div>
                <div className="space-y-0.5 border-r border-slate-200 pr-4">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Sex</span>
                    <p className="text-slate-700 text-xs font-semibold pt-0.5">{patient.gender.toUpperCase()}</p>
                </div>
                <div className="space-y-0.5">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Allergies</span>
                    <p className="text-red-600 font-extrabold pt-0.5 tracking-wide">NKDA</p>
                </div>
            </div>

            {/* Clinic Tabs Interface */}
            <div className="border-b border-slate-200/80 flex gap-2 px-6 pt-3.5 bg-white/30 backdrop-blur-sm">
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
                                ? 'bg-white text-cyan-600 border-slate-200/80 mb-[-1px] pb-3 z-10 shadow-[0_-4px_12px_rgba(6,182,212,0.06)]'
                                : 'bg-transparent text-slate-500 border-transparent hover:bg-white/40 hover:text-slate-800'
                            }`}
                        >
                            <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-cyan-600' : 'text-slate-400'}`} />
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
                    <div className="glass-panel-light rounded-2xl overflow-hidden shadow-md border border-white/60 hover:border-slate-300 transition-all duration-300">
                        <div className="bg-slate-100/50 p-3.5 px-4 border-b border-slate-200/80 font-extrabold text-slate-600 flex justify-between items-center uppercase tracking-wider">
                            <span>Problem List (ICD-10)</span>
                            <Plus className="h-4 w-4 text-slate-400 cursor-pointer hover:text-slate-600 transition-colors" />
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {conditions.map(c => (
                                <li key={c.id} className="p-3.5 px-4 hover:bg-white/40 transition-colors">
                                    <div className="font-bold text-slate-800 leading-snug">{c.code.coding[0].display}</div>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-1.5">
                                        <span className="bg-slate-100 text-cyan-700 px-1.5 py-0.5 rounded border border-slate-200 uppercase font-semibold">{c.code.coding[0].code}</span>
                                        <span>•</span>
                                        <span className="capitalize text-slate-500">{c.clinicalStatus}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Vitals panel */}
                    <div className="glass-panel-light rounded-2xl overflow-hidden shadow-md p-4.5 space-y-4 border border-white/60 hover:border-slate-300 transition-all duration-300">
                        <h4 className="font-extrabold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center justify-between">
                            <span>Recent Vitals</span>
                            <Activity className="h-3.5 w-3.5 text-cyan-600 animate-pulse" />
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 bg-white/80 rounded-xl border border-slate-200/80 flex flex-col justify-center shadow-sm hover:border-cyan-500/20 transition-all">
                                <span className="text-[9px] text-slate-400 font-bold uppercase">Blood Pressure</span>
                                <span className="text-sm font-extrabold text-slate-800 mt-1">138 / 88 mmHg</span>
                                <span className="text-[9px] text-amber-600 font-semibold mt-1">Stage 1 Pre-HTN</span>
                            </div>
                            <div className="p-3 bg-white/80 rounded-xl border border-slate-200/80 flex flex-col justify-center shadow-sm hover:border-red-500/20 transition-all">
                                <span className="text-[9px] text-slate-400 font-bold uppercase">Heart Rate</span>
                                <span className="text-sm font-extrabold text-slate-800 mt-1 flex items-center gap-1.5">
                                    <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 animate-pulse" />
                                    72 bpm
                                </span>
                                <span className="text-[9px] text-emerald-600 font-semibold mt-1">Normal Sinus</span>
                            </div>
                            <div className="p-3 bg-white/80 rounded-xl border border-slate-200/80 flex flex-col justify-center shadow-sm hover:border-blue-500/20 transition-all">
                                <span className="text-[9px] text-slate-400 font-bold uppercase">Temperature</span>
                                <span className="text-sm font-extrabold text-slate-800 mt-1 flex items-center gap-1.5">
                                    <Thermometer className="h-3.5 w-3.5 text-cyan-600" />
                                    98.6 °F
                                </span>
                                <span className="text-[9px] text-emerald-600 font-semibold mt-1">Normal</span>
                            </div>
                            <div className="p-3 bg-white/80 rounded-xl border border-slate-200/80 flex flex-col justify-center shadow-sm hover:border-emerald-500/20 transition-all">
                                <span className="text-[9px] text-slate-400 font-bold uppercase">SpO2 Level</span>
                                <span className="text-sm font-extrabold text-slate-800 mt-1 flex items-center gap-1.5">
                                    <Activity className="h-3.5 w-3.5 text-emerald-600" />
                                    99 %
                                </span>
                                <span className="text-[9px] text-emerald-600 font-semibold mt-1">Room Air</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Tab Work Area */}
                <div className="col-span-12 lg:col-span-9 glass-panel-light rounded-2xl shadow-md min-h-[550px] p-6 border border-white/60 hover:border-slate-300 transition-all duration-300">
                    
                    {/* TAB: CHART SUMMARY */}
                    {activeTab === 'chart' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-slate-200 pb-3.5">
                                <div>
                                    <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
                                        <ClipboardList className="h-4 w-4 text-cyan-600" />
                                        Outpatient Progress Note
                                    </h3>
                                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Service Date: {new Date().toLocaleDateString()} • Provider: Smith, Marcus MD</p>
                                </div>
                                <button
                                    onClick={handleSaveNote}
                                    disabled={savingNote}
                                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-xl text-[10px] font-bold shadow-md shadow-cyan-600/10 transition-all flex items-center gap-1.5 disabled:opacity-60 active:scale-95 border border-cyan-500/10"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    {savingNote ? "Saving Note..." : "Save Note"}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">
                                        Subjective / Chief Complaint
                                    </label>
                                    <textarea 
                                        value={subjectiveNote}
                                        onChange={(e) => setSubjectiveNote(e.target.value)}
                                        className="w-full border border-slate-200 rounded-xl p-3.5 text-xs h-44 font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 leading-relaxed bg-white/90 text-slate-800 shadow-inner"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">
                                        Assessment & Clinical Plan
                                    </label>
                                    <textarea 
                                        value={assessmentNote}
                                        onChange={(e) => setAssessmentNote(e.target.value)}
                                        className="w-full border border-slate-200 rounded-xl p-3.5 text-xs h-44 font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 leading-relaxed bg-white/90 text-slate-800 shadow-inner"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB: ENCOUNTERS */}
                    {activeTab === 'encounters' && (
                        <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-200 pb-3">Encounter History</h3>
                            <div className="overflow-hidden border border-slate-200 rounded-xl shadow-sm bg-white/30">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-100/80 text-[10px] text-slate-500 font-bold uppercase border-b border-slate-200">
                                        <tr>
                                            <th className="p-3.5 px-4">Visit Date</th>
                                            <th className="p-3.5">Class</th>
                                            <th className="p-3.5">Reason</th>
                                            <th className="p-3.5">Provider</th>
                                            <th className="p-3.5 text-right px-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                                        <tr className="hover:bg-white/40 transition-colors">
                                            <td className="p-3.5 px-4 font-mono text-cyan-700">2026-05-21</td>
                                            <td className="p-3.5">Ambulatory (Outpatient)</td>
                                            <td className="p-3.5">Hypertension follow-up & Diabetes therapy review</td>
                                            <td className="p-3.5">Dr. Marcus Smith, MD</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-bold border border-emerald-100 text-[10px]">Finished</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/40 transition-colors">
                                            <td className="p-3.5 px-4 font-mono text-cyan-700">2025-10-10</td>
                                            <td className="p-3.5">Ambulatory (Outpatient)</td>
                                            <td className="p-3.5">Annual physical & basic blood panel collection</td>
                                            <td className="p-3.5">Dr. Marcus Smith, MD</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-bold border border-emerald-100 text-[10px]">Finished</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB: MEDICATIONS */}
                    {activeTab === 'medications' && (
                        <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-200 pb-3">Active Prescription Log</h3>
                            <div className="overflow-hidden border border-slate-200 rounded-xl shadow-sm bg-white/30">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-100/80 text-[10px] text-slate-500 font-bold uppercase border-b border-slate-200">
                                        <tr>
                                            <th className="p-3.5 px-4">Medication Name</th>
                                            <th className="p-3.5">Dosage & Sig</th>
                                            <th className="p-3.5">Date Initiated</th>
                                            <th className="p-3.5 text-right px-4">Coverage Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-slate-600 font-medium font-mono text-[11px]">
                                        <tr className="hover:bg-white/40 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-slate-800 font-sans">Lisinopril 10mg PO</td>
                                            <td className="p-3.5">Take 1 tablet daily by mouth for HTN</td>
                                            <td className="p-3.5">2025-10-10</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-bold border border-emerald-100 font-sans text-[10px]">ACTIVE</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/40 text-slate-400 transition-colors">
                                            <td className="p-3.5 px-4 font-sans line-through">Metformin 500mg PO</td>
                                            <td className="p-3.5 line-through">Take 1 tablet twice daily with meals</td>
                                            <td className="p-3.5">2026-04-12</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md font-bold border border-slate-200 uppercase font-sans text-[10px]">DISCONTINUED</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/40 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-cyan-700 font-sans">Janumet 50/1000mg PO</td>
                                            <td className="p-3.5">Take 1 tablet daily by mouth with dinner</td>
                                            <td className="p-3.5">2026-05-21</td>
                                            <td className="p-3.5 text-right px-4"><span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md font-bold border border-amber-200 font-sans text-[10px] animate-pulse">PENDING AUTH</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB: ORDERS */}
                    {activeTab === 'orders' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                                <h3 className="font-extrabold text-sm text-slate-800">EHR Active Clinical Orders</h3>
                                <button className="border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800 px-3 py-1.5 rounded-xl text-[10px] font-bold shadow-sm transition-all flex items-center gap-1">
                                    <Plus className="h-3.5 w-3.5 text-cyan-600" />
                                    New Order Entry
                                </button>
                            </div>

                            <div className="overflow-hidden border border-slate-200 rounded-xl shadow-sm bg-white/30">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-100/80 text-[10px] text-slate-500 font-bold uppercase border-b border-slate-200">
                                        <tr>
                                            <th className="p-3.5 px-4">Ordered Care Service</th>
                                            <th className="p-3.5">Ordering Provider</th>
                                            <th className="p-3.5">Status</th>
                                            <th className="p-3.5 text-right px-4">Timestamp</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                                        {orders.map((order, idx) => (
                                            <tr key={idx} className="hover:bg-white/40 font-mono text-[11px] animate-in fade-in duration-300 transition-colors">
                                                <td className="p-3.5 px-4 font-bold text-slate-800 font-sans">{order}</td>
                                                <td className="p-3.5">Dr. Marcus Smith, MD</td>
                                                <td className="p-3.5 text-slate-500 font-sans">
                                                    <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                                                        <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                                        Signed & Sent
                                                    </span>
                                                </td>
                                                <td className="p-3.5 text-right text-slate-400 font-sans px-4">{new Date().toLocaleDateString()}</td>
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
                            <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-200 pb-3">FHIR Labs Registry</h3>
                            <div className="overflow-hidden border border-slate-200 rounded-xl shadow-sm bg-white/30">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-100/80 text-[10px] text-slate-500 font-bold uppercase border-b border-slate-200">
                                        <tr>
                                            <th className="p-3.5 px-4">Lab Diagnostic Profile</th>
                                            <th className="p-3.5">Requesting Clinic</th>
                                            <th className="p-3.5">Clinical Specimen</th>
                                            <th className="p-3.5 text-right px-4">Result Details</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-slate-600 font-medium font-mono text-[11px]">
                                        <tr className="hover:bg-white/40 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-slate-800 font-sans">Lipid Panel, Serum</td>
                                            <td className="p-3.5">City Health Outpatient</td>
                                            <td className="p-3.5">Blood Venipuncture</td>
                                            <td className="p-3.5 text-right px-4 text-amber-600 font-bold">4 values flagged high</td>
                                        </tr>
                                        <tr className="hover:bg-white/40 transition-colors">
                                            <td className="p-3.5 px-4 font-bold text-slate-800 font-sans">Comprehensive Metabolic Panel (CMP)</td>
                                            <td className="p-3.5">City Health Outpatient</td>
                                            <td className="p-3.5">Blood Venipuncture</td>
                                            <td className="p-3.5 text-right px-4 text-emerald-600 font-bold">All values normal</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Float Overlay Widget Mock */}
            <CareBridgeOverlay onAction={handleOverlayAction} />
        </div>
    );
}
