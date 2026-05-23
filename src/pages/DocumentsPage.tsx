import { useState } from 'react';
import { 
    Folder, 
    FileText, 
    ChevronLeft, 
    Search, 
    CreditCard, 
    FileSymlink, 
    Beaker, 
    Pill, 
    ArrowLeft, 
    Download, 
    Printer, 
    X, 
    ShieldCheck, 
    Activity,
    Lock,
    Upload
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface StaticDocument {
    id: string;
    name: string;
    type: 'pdf' | 'image';
    uploadedBy: string;
    date: string;
    category: 'labs' | 'prescriptions' | 'referrals' | 'insurance';
    size: string;
}

export function DocumentsPage() {
    const { request, addDocument } = useApp();
    const [activeFolder, setActiveFolder] = useState<'labs' | 'prescriptions' | 'referrals' | 'insurance' | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [previewDoc, setPreviewDoc] = useState<StaticDocument | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = () => {
        setIsUploading(true);
        setTimeout(() => {
            const newDoc = {
                id: Math.random().toString(36).substr(2, 9),
                name: 'Medical_Necessity_Form_Janumet.pdf',
                type: 'pdf' as const,
                uploadedBy: 'patient' as const,
                date: new Date().toLocaleDateString(),
            };
            addDocument(newDoc);
            setIsUploading(false);
        }, 1200);
    };

    // Mock static documents in other folders
    const staticDocs: StaticDocument[] = [
        {
            id: 'DOC-LAB-01',
            name: 'CMP_Blood_Panel_04-12-2026.pdf',
            type: 'pdf',
            uploadedBy: 'City Labs Diagnostic',
            date: '04/12/2026',
            category: 'labs',
            size: '2.4 MB'
        },
        {
            id: 'DOC-LAB-02',
            name: 'Lipid_Panel_05-18-2026.pdf',
            type: 'pdf',
            uploadedBy: 'City Labs Diagnostic',
            date: '05/18/2026',
            category: 'labs',
            size: '1.8 MB'
        },
        {
            id: 'DOC-RX-01',
            name: 'Lisinopril_Rx_Active.pdf',
            type: 'pdf',
            uploadedBy: 'Dr. Marcus Smith',
            date: '10/10/2025',
            category: 'prescriptions',
            size: '890 KB'
        },
        {
            id: 'DOC-REF-01',
            name: 'Cardiology_Referral_Dyson.pdf',
            type: 'pdf',
            uploadedBy: 'Dr. Marcus Smith',
            date: '05/01/2026',
            category: 'referrals',
            size: '1.1 MB'
        },
        {
            id: 'DOC-INS-01',
            name: 'BCBS_Member_Card_SarahConnor.pdf',
            type: 'pdf',
            uploadedBy: 'Sarah Connor',
            date: '01/01/2026',
            category: 'insurance',
            size: '1.5 MB'
        }
    ];

    const folders = [
        {
            id: 'labs' as const,
            name: 'Lab Results',
            description: 'Blood work, diagnostic tests, metabolic panels',
            icon: Beaker,
            color: 'from-purple-500 to-indigo-600',
            bgLight: 'bg-purple-50 text-purple-600 border-purple-100',
            count: staticDocs.filter(d => d.category === 'labs').length
        },
        {
            id: 'prescriptions' as const,
            name: 'Prescriptions & Auths',
            description: 'Active medications, clinical approvals, drug details',
            icon: Pill,
            color: 'from-blue-500 to-cyan-600',
            bgLight: 'bg-blue-50 text-blue-600 border-blue-100',
            count: staticDocs.filter(d => d.category === 'prescriptions').length + request.documents.length
        },
        {
            id: 'referrals' as const,
            name: 'Referral Slips',
            description: 'Physician direct consultation forms & clinic coordinates',
            icon: FileSymlink,
            color: 'from-emerald-500 to-teal-600',
            bgLight: 'bg-emerald-50 text-emerald-600 border-emerald-100',
            count: staticDocs.filter(d => d.category === 'referrals').length
        },
        {
            id: 'insurance' as const,
            name: 'Insurance & Cards',
            description: 'Coverage policies, eligibility details, subscriber info',
            icon: CreditCard,
            color: 'from-amber-500 to-orange-600',
            bgLight: 'bg-amber-50 text-amber-600 border-amber-100',
            count: staticDocs.filter(d => d.category === 'insurance').length
        }
    ];

    // Search and filter documents
    const filteredDocs = staticDocs.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              doc.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeFolder ? doc.category === activeFolder : true;
        return matchesSearch && matchesCategory;
    });

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="space-y-6">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-gradient-gold">
                        My Health Records
                    </h1>
                    <p className="text-xs font-semibold text-slate-450">
                        Securely organize, store, and preview your clinical documentation.
                    </p>
                </div>
                
                {/* Search Bar */}
                <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search records..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 premium-input placeholder:text-slate-550 placeholder:font-semibold"
                    />
                </div>
            </div>

            {/* Folder Grid when no folder is active */}
            {!activeFolder ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {folders.map((folder) => {
                        const Icon = folder.icon;
                        return (
                            <button
                                key={folder.id}
                                onClick={() => setActiveFolder(folder.id)}
                                className="group text-left glass-card rounded-2xl p-5 hover:border-[#ff5a1f]/20 hover:shadow-glow-blue-light transition-all duration-300 relative overflow-hidden active:scale-[0.99]"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                                
                                <div className={`h-10 w-10 rounded-xl flex items-center justify-center border mb-4 bg-gradient-to-br ${folder.color} text-white shadow-md shadow-blue-500/10`}>
                                    <Icon className="h-5 w-5" />
                                </div>
 
                                <div className="space-y-1">
                                    <h3 className="font-extrabold text-white text-sm group-hover:text-blue-450 transition-colors">
                                        {folder.name}
                                    </h3>
                                    <p className="text-[11px] text-slate-400 leading-normal line-clamp-2">
                                        {folder.description}
                                    </p>
                                </div>

                                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-bold text-slate-400">
                                    <span className="bg-[#0b0c0e] px-2 py-0.5 rounded-full text-slate-300 border border-white/5">
                                        {folder.count} {folder.count === 1 ? 'file' : 'files'}
                                    </span>
                                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                                        Open Folder <ChevronLeft className="h-3 w-3 rotate-180" />
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            ) : (
                /* Drill down folder view */
                <div className="space-y-6">
                    {/* Back header */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setActiveFolder(null)}
                            className="p-2 hover:bg-white/5 rounded-xl transition-all border border-white/10 bg-[#121418] text-slate-300 flex items-center justify-center shadow-sm active:scale-95"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </button>
                        <div>
                            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Directory / Folders</span>
                            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                                {folders.find(f => f.id === activeFolder)?.name}
                            </h2>
                        </div>
                    </div>

                    {/* Folder Content Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Files list */}
                        <div className="lg:col-span-2 space-y-3">
                            <div className="glass-panel rounded-2xl overflow-hidden shadow-premium-dark">
                                <div className="p-4 bg-[#121418]/40 border-b border-white/5 flex items-center justify-between px-5">
                                    <span className="text-xs font-bold text-white">Folder Items</span>
                                    <span className="text-[10px] font-semibold text-slate-400">
                                        Showing {filteredDocs.length} items
                                    </span>
                                </div>

                                <div className="divide-y divide-white/5">
                                    {filteredDocs.length === 0 ? (
                                        <div className="text-center py-12 text-slate-500 text-xs flex flex-col items-center justify-center p-6">
                                            <Folder className="h-8 w-8 text-slate-650 mb-2" />
                                            <p className="font-bold text-slate-400">No items found</p>
                                            <p className="text-[10px] text-slate-550 mt-0.5">Try a different search query or upload a file.</p>
                                        </div>
                                    ) : (
                                        filteredDocs.map((doc) => (
                                            <div 
                                                key={doc.id}
                                                className="flex items-center justify-between p-4 hover:bg-white/2 transition-colors group cursor-pointer"
                                                onClick={() => setPreviewDoc(doc)}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 bg-rose-500/10 text-rose-450 rounded-xl flex items-center justify-center border border-rose-500/20 shadow-sm shrink-0">
                                                        <FileText className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xs font-extrabold text-white group-hover:text-blue-400 transition-colors font-sans">
                                                            {doc.name}
                                                        </h4>
                                                        <div className="flex items-center gap-2 text-[10px] text-slate-450 font-semibold mt-0.5">
                                                            <span>{doc.size}</span>
                                                            <span>•</span>
                                                            <span>By {doc.uploadedBy}</span>
                                                            <span>•</span>
                                                            <span>{doc.date}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setPreviewDoc(doc);
                                                    }}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#ff5a1f]/10 text-[#ff5a1f] px-2.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 hover:bg-[#ff5a1f]/15 border border-[#ff5a1f]/20"
                                                >
                                                    View Document
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right details or uploader side panel */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Special integrations per folder */}
                            {activeFolder === 'prescriptions' && (
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-lg relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
                                        <Lock className="h-6 w-6 text-blue-200 mb-3" />
                                        <h3 className="font-extrabold text-sm mb-1">Prior Auth Portal</h3>
                                        <p className="text-[11px] text-blue-100 leading-relaxed mb-4">
                                            Clinical justifications and medical necessity forms are automatically synced here to support your pharmacy claims.
                                        </p>
                                        <div className="bg-white/10 rounded-xl p-3 border border-white/10 flex items-center gap-3">
                                            <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
                                            <div className="text-[10px]">
                                                <p className="font-bold">256-bit HIPAA Secure</p>
                                                <p className="text-blue-200">Documents verified by clinic registry.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="glass-panel p-5 rounded-2xl border border-dashed border-white/5 text-center flex flex-col items-center justify-center bg-white/1 shadow-sm">
                                        <Upload className="h-6 w-6 text-slate-500 mb-2.5" />
                                        <h4 className="font-bold text-xs text-white">Upload New Justification</h4>
                                        <p className="text-[10px] text-slate-450 mt-1 max-w-[180px] mx-auto leading-normal mb-4 font-semibold">
                                            Select files to upload and sync to your prior authorization history.
                                        </p>
                                        <button
                                            onClick={handleUpload}
                                            disabled={isUploading}
                                            className="w-full text-xs bg-[#ff5a1f] hover:bg-[#ff6b2b] text-white px-3 py-2 rounded-xl disabled:opacity-50 flex items-center justify-center gap-1.5 font-bold shadow-lg shadow-[#ff5a1f]/10 transition-all active:scale-[0.98] cursor-pointer"
                                        >
                                            {isUploading ? 'Uploading...' : 'Upload File'}
                                        </button>
                                    </div>
                                </div>
                            )}                             {activeFolder === 'labs' && (
                                <div className="glass-panel rounded-2xl p-5 space-y-4 border border-white/5">
                                    <h3 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                                        <Activity className="h-4 w-4 text-purple-400" />
                                        Lab Summary Metrics
                                    </h3>
                                    <div className="p-3 bg-purple-550/10 rounded-xl border border-purple-500/20 flex items-center justify-between">
                                        <span className="text-[11px] font-bold text-purple-400">Completed Panels</span>
                                        <span className="text-xs font-extrabold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-lg">2 Panels</span>
                                    </div>
                                    <div className="space-y-2 text-[11px]">
                                        <p className="text-slate-500 font-bold uppercase tracking-wider text-[9px]">Flagged Values</p>
                                        <div className="flex justify-between items-center bg-[#ff5a1f]/5 p-2.5 rounded-lg border border-[#ff5a1f]/10">
                                            <span className="font-semibold text-slate-300">LDL Cholesterol</span>
                                            <span className="font-extrabold text-[#ff5a1f]">135 mg/dL (High)</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-[#ff5a1f]/5 p-2.5 rounded-lg border border-[#ff5a1f]/10">
                                            <span className="font-semibold text-slate-300">Total Triglycerides</span>
                                            <span className="font-extrabold text-[#ff5a1f]">160 mg/dL (High)</span>
                                        </div>
                                    </div>
                                    <div className="pt-2 border-t border-white/5 text-[10px] text-slate-500 font-semibold leading-normal">
                                        *Refer to physician dashboard for clinical recommendations regarding metabolic lipid controls.
                                    </div>
                                </div>
                            )}

                            {activeFolder === 'insurance' && (
                                <div className="glass-panel rounded-2xl p-5 space-y-4 border border-white/5">
                                    <h3 className="font-bold text-xs text-white uppercase tracking-wider">
                                        Insurance Plan Status
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                                            <p className="text-[10px] text-slate-500 font-bold uppercase">Active Plan</p>
                                            <p className="text-xs font-extrabold text-white">BCBS PPO Preferred</p>
                                        </div>
                                        <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                                            <p className="text-[10px] text-slate-500 font-bold uppercase">Eligibility Status</p>
                                            <p className="text-xs font-extrabold text-emerald-400 flex items-center gap-1">
                                                Active • Verified today
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Custom Interactive Preview Modals */}
            {previewDoc && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="glass-panel rounded-2xl max-w-2xl w-full h-[85vh] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-white/5">
                        {/* Header */}
                        <div className="p-4 border-b border-white/5 bg-[#121418]/90 backdrop-blur-md flex justify-between items-center px-6">
                            <div className="flex items-center gap-2.5">
                                <div className="h-8 w-8 bg-rose-500/10 rounded-lg flex items-center justify-center text-rose-400 border border-rose-500/20">
                                    <FileText className="h-4 w-4" />
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-white text-sm">{previewDoc.name}</h4>
                                    <p className="text-[10px] text-slate-450 font-semibold">Reference ID: {previewDoc.id} • {previewDoc.size}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button 
                                    onClick={handlePrint}
                                    className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors" 
                                    title="Print File"
                                >
                                    <Printer className="h-4 w-4" />
                                </button>
                                <button className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors" title="Download PDF">
                                    <Download className="h-4 w-4" />
                                </button>
                                <button 
                                    onClick={() => setPreviewDoc(null)} 
                                    className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors ml-1"
                                >
                                    <X className="h-4.5 w-4.5" />
                                </button>
                            </div>
                        </div>

                        {/* Scrollable Document Body */}
                        <div className="flex-1 overflow-y-auto bg-[#0b0c0e]/80 p-6 flex justify-center">
                            
                            {/* Rendering: Lab Report */}
                            {previewDoc.category === 'labs' && (
                                <div className="bg-white w-full max-w-[550px] border border-gray-200 shadow-md p-8 font-sans space-y-6 text-gray-800 text-xs min-h-[600px] relative">
                                    <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                                        <div>
                                            <h2 className="text-sm font-extrabold uppercase text-gray-900 tracking-wider">City Labs Diagnostics</h2>
                                            <p className="text-[10px] text-gray-400 font-semibold">100 Health Sciences Way, Los Angeles, CA</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-900">CLIA: 05D1234567</p>
                                            <p className="text-gray-400 text-[10px]">Report Date: {previewDoc.date}</p>
                                        </div>
                                    </div>

                                    {/* Patient Info */}
                                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-3 rounded-lg border border-gray-200/60 font-semibold">
                                        <div>
                                            <p className="text-[9px] text-gray-400 uppercase">Patient Information</p>
                                            <p className="text-gray-900">Sarah Connor</p>
                                            <p className="text-gray-500">DOB: 05/12/1984 (Female)</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-gray-400 uppercase">Ordering Physician</p>
                                            <p className="text-gray-900">Dr. Marcus Smith, MD</p>
                                            <p className="text-gray-500">NPI: 1234567890</p>
                                        </div>
                                    </div>

                                    {/* Lab Test Results Table */}
                                    <div className="space-y-3">
                                        <h3 className="font-extrabold uppercase text-[9px] text-gray-400 tracking-wider">
                                            {previewDoc.id === 'DOC-LAB-01' ? 'Comprehensive Metabolic Panel (CMP)' : 'Lipid Panel, Serum'}
                                        </h3>
                                        
                                        <table className="w-full text-left text-[11px]">
                                            <thead>
                                                <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase text-[9px]">
                                                    <th className="pb-1.5">Test Name</th>
                                                    <th className="pb-1.5 text-right">Value</th>
                                                    <th className="pb-1.5 text-right">Reference Range</th>
                                                    <th className="pb-1.5 text-right">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 font-medium">
                                                {previewDoc.id === 'DOC-LAB-01' ? (
                                                    <>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">Glucose, Serum</td>
                                                            <td className="py-2 text-right">92 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">70 - 99</td>
                                                            <td className="py-2 text-right text-emerald-600 font-bold">Normal</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">BUN (Urea Nitrogen)</td>
                                                            <td className="py-2 text-right">14 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">7 - 20</td>
                                                            <td className="py-2 text-right text-emerald-600 font-bold">Normal</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">Creatinine, Serum</td>
                                                            <td className="py-2 text-right">0.85 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">0.60 - 1.20</td>
                                                            <td className="py-2 text-right text-emerald-600 font-bold">Normal</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">Sodium, Serum</td>
                                                            <td className="py-2 text-right">139 mmol/L</td>
                                                            <td className="py-2 text-right text-gray-400">136 - 145</td>
                                                            <td className="py-2 text-right text-emerald-600 font-bold">Normal</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">Potassium, Serum</td>
                                                            <td className="py-2 text-right">4.2 mmol/L</td>
                                                            <td className="py-2 text-right text-gray-400">3.5 - 5.1</td>
                                                            <td className="py-2 text-right text-emerald-600 font-bold">Normal</td>
                                                        </tr>
                                                    </>
                                                ) : (
                                                    <>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">Cholesterol, Total</td>
                                                            <td className="py-2 text-right font-bold text-orange-600">215 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">&lt; 200</td>
                                                            <td className="py-2 text-right text-orange-600 font-bold">HIGH</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">Triglycerides</td>
                                                            <td className="py-2 text-right font-bold text-orange-600">160 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">&lt; 150</td>
                                                            <td className="py-2 text-right text-orange-600 font-bold">HIGH</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">HDL Cholesterol</td>
                                                            <td className="py-2 text-right font-bold text-orange-600">48 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">&gt; 50</td>
                                                            <td className="py-2 text-right text-orange-600 font-bold">LOW</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="py-2 text-gray-900">LDL Cholesterol, Calc</td>
                                                            <td className="py-2 text-right font-bold text-orange-600">135 mg/dL</td>
                                                            <td className="py-2 text-right text-gray-400">&lt; 100</td>
                                                            <td className="py-2 text-right text-orange-600 font-bold">HIGH</td>
                                                        </tr>
                                                    </>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Lab Signature */}
                                    <div className="pt-6 border-t border-gray-100 flex justify-between items-end text-gray-400">
                                        <div>
                                            <p className="text-[8px] uppercase font-bold">Lab Director</p>
                                            <p className="font-serif italic text-gray-800 text-[11px]">Robert Vance, PhD</p>
                                        </div>
                                        <div className="flex items-center gap-1 text-[9px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                                            <ShieldCheck className="h-3.5 w-3.5" />
                                            CLIA Certified Result
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Rendering: Prescription slip */}
                            {previewDoc.category === 'prescriptions' && (
                                <div className="bg-white w-full max-w-[500px] border-2 border-dashed border-blue-200 shadow-md p-8 font-sans space-y-6 text-gray-800 text-xs min-h-[550px] relative">
                                    <div className="border-b border-gray-200 pb-4 text-center">
                                        <h2 className="text-sm font-extrabold uppercase text-gray-900 tracking-wider flex items-center justify-center gap-1">
                                            <Pill className="h-4 w-4 text-blue-600" />
                                            City Health Medical Group
                                        </h2>
                                        <p className="text-[10px] text-gray-400 font-semibold">1200 Wilshire Blvd, Suite 400, Los Angeles, CA</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="border-b border-gray-100 pb-3 flex justify-between">
                                            <div>
                                                <span className="text-[9px] text-gray-400 uppercase font-bold">Patient Name</span>
                                                <p className="text-gray-900 font-bold">Sarah Connor</p>
                                                <p className="text-gray-500">123 Tech Blvd, Los Angeles</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[9px] text-gray-400 uppercase font-bold">Date</span>
                                                <p className="text-gray-900 font-bold">{previewDoc.date}</p>
                                                <p className="text-gray-500">Rx No: 200499281</p>
                                            </div>
                                        </div>

                                        <div className="space-y-4 pt-2">
                                            <div className="bg-blue-50/40 p-4 border border-blue-100 rounded-xl space-y-2">
                                                <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider">℞ Ordered Medication</span>
                                                <h3 className="text-sm font-extrabold text-blue-900">Lisinopril 10mg PO</h3>
                                                <p className="text-gray-600 font-semibold">Sig: Take 1 tablet by mouth once daily for management of primary hypertension.</p>
                                                <div className="flex gap-6 text-[10px] text-gray-500 font-bold pt-2">
                                                    <span>Dispense: 30 Tablets</span>
                                                    <span>Refills: 3</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Doctor Signature */}
                                        <div className="pt-12 flex justify-between items-end">
                                            <div>
                                                <p className="text-[9px] text-gray-400 uppercase font-bold">Prescriber</p>
                                                <p className="font-serif italic text-sm text-gray-900 font-bold">M. Smith, M.D.</p>
                                                <p className="text-gray-500 font-semibold">NPI: 1234567890</p>
                                            </div>
                                            <div className="flex items-center gap-1 text-[9px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                                e-Prescribed Secure
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Rendering: Referral letter */}
                            {previewDoc.category === 'referrals' && (
                                <div className="bg-white w-full max-w-[500px] border border-gray-200 shadow-md p-8 font-sans space-y-6 text-gray-800 text-xs min-h-[550px] relative">
                                    <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                                        <div>
                                            <h2 className="text-sm font-extrabold uppercase text-gray-900 tracking-wider">City Health Medical</h2>
                                            <p className="text-[10px] text-gray-400 font-semibold">1200 Wilshire Blvd, Los Angeles, CA</p>
                                        </div>
                                        <div className="text-right text-[10px] text-gray-400 font-bold">
                                            <p>REF ID: REF-101-C</p>
                                            <p>Date: {previewDoc.date}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 font-semibold text-gray-700">
                                        <div>
                                            <p className="text-[9px] text-gray-400 uppercase">To Specialist Office</p>
                                            <p className="text-gray-900 font-bold">Dr. Miles Dyson, MD, FACC</p>
                                            <p className="text-gray-500">Department of Cardiology • Cyberdyne Medical</p>
                                        </div>

                                        <div className="pt-2">
                                            <p className="text-[9px] text-gray-400 uppercase">Re: Patient Consultation Referral</p>
                                            <p className="text-gray-900 font-bold">Sarah Connor (DOB: 05/12/1984)</p>
                                        </div>

                                        <div className="space-y-2 leading-relaxed text-gray-600 font-medium pt-2">
                                            <p>Dear Dr. Dyson,</p>
                                            <p>
                                                I am referring Sarah Connor to your clinic for a comprehensive cardiovascular assessment. 
                                                The patient has reported intermittent palpitations over the past six weeks, accompanied by mild dyspnea on exertion. 
                                                Recent EKG showed slight sinus tachycardia but was otherwise non-diagnostic.
                                            </p>
                                            <p>
                                                She is currently managed on Lisinopril 10mg PO Daily for essential hypertension. Please evaluate and recommend appropriate therapy.
                                            </p>
                                            <p>Sincerely,</p>
                                        </div>

                                        <div className="pt-6 flex justify-between items-end">
                                            <div>
                                                <p className="font-serif italic text-gray-900 text-sm font-bold">Dr. Marcus Smith, MD</p>
                                                <p className="text-gray-400 text-[10px]">Primary Care Physician</p>
                                            </div>
                                            <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                                Authorized Referral
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Rendering: Insurance Card */}
                            {previewDoc.category === 'insurance' && (
                                <div className="w-full max-w-[500px] flex items-center justify-center p-6 min-h-[400px]">
                                    <div className="w-full max-w-[380px] aspect-[1.586/1] bg-white/95 backdrop-blur-md text-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden border border-slate-200/80">
                                        {/* Card Design elements */}
                                        <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-br from-blue-100 to-transparent rounded-full -translate-y-12 translate-x-12" />
                                        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-sky-100/40 rounded-full" />
                                        
                                        <div className="flex justify-between items-start mb-6">
                                            <div>
                                                <h3 className="font-extrabold text-sm tracking-tight leading-none text-slate-800 bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">Blue Cross Blue Shield</h3>
                                                <span className="text-[8px] text-slate-500 uppercase tracking-widest font-extrabold">Preferred Provider Organization (PPO)</span>
                                            </div>
                                            <div className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[8px] font-extrabold tracking-wider border border-blue-100 uppercase">
                                                State Plan
                                            </div>
                                        </div>

                                        <div className="space-y-2 mt-4 relative z-10">
                                            <div>
                                                <span className="text-[7px] text-slate-400 uppercase tracking-wider font-extrabold">Subscriber Name</span>
                                                <p className="text-xs font-bold leading-none text-slate-800">Sarah Connor</p>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 pt-1">
                                                <div>
                                                    <span className="text-[7px] text-slate-400 uppercase tracking-wider font-extrabold">Member ID</span>
                                                    <p className="text-xs font-mono font-bold leading-none text-slate-800">BCB998877665</p>
                                                </div>
                                                <div>
                                                    <span className="text-[7px] text-slate-400 uppercase tracking-wider font-extrabold">Group Number</span>
                                                    <p className="text-xs font-mono font-bold leading-none text-slate-800">442991-A</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-6 pt-3 border-t border-slate-200 flex justify-between text-[8px] font-bold text-slate-500 relative z-10">
                                            <div>
                                                <span>PCP Copay: </span>
                                                <span className="text-slate-800 font-extrabold">$15</span>
                                            </div>
                                            <div>
                                                <span>Specialist: </span>
                                                <span className="text-slate-800 font-extrabold">$30</span>
                                            </div>
                                            <div>
                                                <span>ER Copay: </span>
                                                <span className="text-slate-800 font-extrabold">$150</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-slate-200 bg-white/60 backdrop-blur-md flex justify-end gap-3 px-6 shrink-0">
                            <button 
                                onClick={() => setPreviewDoc(null)} 
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow transition-all active:scale-95"
                            >
                                Close Preview
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

