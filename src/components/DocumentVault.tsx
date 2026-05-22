import { useState } from 'react';
import { FileText, Upload, Eye, Lock, X, Printer, Download, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp, type Document } from '../context/AppContext';

export function DocumentVault({ readOnly = false }: { readOnly?: boolean }) {
    const { request, addDocument } = useApp();
    const [isUploading, setIsUploading] = useState(false);
    const [previewDoc, setPreviewDoc] = useState<Document | null>(null);

    const handleUpload = () => {
        setIsUploading(true);
        setTimeout(() => {
            const newDoc: Document = {
                id: Math.random().toString(36).substr(2, 9),
                name: 'Medical_Necessity_Form_Janumet.pdf',
                type: 'pdf',
                uploadedBy: 'doctor',
                date: new Date().toLocaleDateString(),
            };
            addDocument(newDoc);
            setIsUploading(false);
        }, 1200);
    };

    return (
        <div className="glass-panel-light rounded-2xl border border-white/60 overflow-hidden shadow-premium">
            <div className="p-4 border-b border-slate-100 bg-gradient-to-r from-slate-50/50 to-white/30 flex justify-between items-center px-5">
                <div className="flex items-center gap-2">
                    <Lock className="h-4.5 w-4.5 text-emerald-600" />
                    <h3 className="font-bold text-slate-800 text-sm">Secure Health Vault</h3>
                </div>
                {!readOnly && (
                    <button
                        onClick={handleUpload}
                        disabled={isUploading}
                        className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-xl disabled:opacity-50 flex items-center gap-1.5 font-bold shadow-lg shadow-blue-600/10 transition-all active:scale-[0.98]"
                    >
                        <Upload className="h-3.5 w-3.5" />
                        {isUploading ? 'Uploading...' : 'Upload File'}
                    </button>
                )}
            </div>

            <div className="p-5">
                {request.documents.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-xs border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-6 bg-slate-50/20">
                        <FileText className="h-8 w-8 text-slate-300 mb-2" />
                        <p className="font-bold text-slate-700">Health Vault is Empty</p>
                        <p className="text-[10px] text-slate-500 mt-0.5 font-medium max-w-[220px] mx-auto leading-normal">Upload medical necessity forms, lab charts, or ID cards to instantly share them.</p>
                    </div>
                ) : (
                    <div className="space-y-2.5">
                        {request.documents.map((doc) => (
                            <div 
                                key={doc.id} 
                                className="flex items-center justify-between p-3 bg-white/50 rounded-xl border border-slate-200/60 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-glow-blue-light transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-9 w-9 bg-red-50 text-red-600 rounded-lg flex items-center justify-center border border-red-100 shadow-sm">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{doc.name}</p>
                                        <p className="text-[10px] text-slate-500 font-semibold">Uploaded by {doc.uploadedBy} on {doc.date}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setPreviewDoc(doc)}
                                    className="text-slate-400 hover:text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition-all"
                                    title="Preview Document"
                                >
                                    <Eye className="h-4.5 w-4.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Document Preview Modal */}
            {previewDoc && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="glass-panel-light rounded-2xl max-w-2xl w-full h-[85vh] shadow-2xl border border-white/80 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                        {/* Preview Header */}
                        <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex justify-between items-center px-6">
                            <div className="flex items-center gap-2.5">
                                <div className="h-8 w-8 bg-red-50 rounded-lg flex items-center justify-center text-red-600 border border-red-100">
                                    <FileText className="h-4 w-4" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">{previewDoc.name}</h4>
                                    <p className="text-[10px] text-slate-500 font-semibold">Audit Code: {previewDoc.id} • PDF File</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-500 transition-colors" title="Print File">
                                    <Printer className="h-4 w-4" />
                                </button>
                                <button className="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-500 transition-colors" title="Download PDF">
                                    <Download className="h-4 w-4" />
                                </button>
                                <button 
                                    onClick={() => setPreviewDoc(null)} 
                                    className="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 transition-colors ml-1"
                                >
                                    <X className="h-4.5 w-4.5" />
                                </button>
                            </div>
                        </div>

                        {/* Preview Body (Simulated Document Sheet) */}
                        <div className="flex-1 overflow-y-auto bg-slate-100/50 p-6 flex justify-center">
                            <div className="bg-white w-full max-w-[500px] border border-slate-200 shadow-md p-8 font-sans space-y-6 text-slate-800 text-xs min-h-[600px] relative rounded-lg">
                                {/* Watermark or border stamps */}
                                <div className="absolute top-8 right-8 border-2 border-emerald-500 text-emerald-500 px-3 py-1 font-bold text-[10px] uppercase rounded tracking-wider flex items-center gap-1 rotate-12 bg-white">
                                    <CheckCircle2 className="h-3 w-3" />
                                    Verified
                                </div>

                                <div className="text-center space-y-1.5 border-b border-slate-200 pb-4">
                                    <h2 className="text-sm font-extrabold uppercase text-slate-800 tracking-wider">Clinical Justification & Medical Necessity</h2>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Department of Endocrinology • City Medical Specialists</p>
                                </div>

                                {/* Patient/Provider details section */}
                                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg border border-slate-200/60 font-semibold">
                                    <div className="space-y-1">
                                        <p className="text-[9px] text-slate-400 uppercase">Patient Information</p>
                                        <p className="text-slate-800">Connor, Sarah J.</p>
                                        <p className="text-slate-500 font-medium">DOB: 05/12/1984 • ID: P-101</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] text-slate-400 uppercase">Prescribing Physician</p>
                                        <p className="text-slate-800">Dr. Marcus Smith, MD</p>
                                        <p className="text-slate-500 font-medium">NPI: 1234567890 • Specialty: Endo</p>
                                    </div>
                                </div>

                                {/* Clinical Justifications */}
                                <div className="space-y-3">
                                    <h5 className="font-extrabold uppercase text-[9px] text-slate-400 tracking-wider">Clinical Assessment & Rationale</h5>
                                    
                                    <div className="space-y-2 font-medium text-slate-600 leading-relaxed">
                                        <p>
                                            <strong>Diagnosis:</strong> Type 2 Diabetes Mellitus without complications (E11.9).
                                        </p>
                                        <p>
                                            <strong>Ordered Therapy:</strong> Janumet 50/1000mg PO Daily.
                                        </p>
                                        <p>
                                            <strong>Medical Justification:</strong> Standard first-line generic Metformin was trialed at therapeutic doses for a period of 6 weeks. The patient experienced severe, unresolving gastrointestinal side effects (abdominal cramping and vomiting), leading to non-compliance and poor glycemic control.
                                        </p>
                                        <p>
                                            Janumet combines Sitagliptin with a specialized slow-release Metformin formulation that provides superior glycemic management with optimal clinical GI tolerance. Brand name authorization is medically necessary.
                                        </p>
                                    </div>
                                </div>

                                {/* Signature */}
                                <div className="pt-8 border-t border-slate-100 flex justify-between items-end">
                                    <div className="space-y-0.5">
                                        <p className="text-[9px] text-slate-400 uppercase font-bold">Authorized Signature</p>
                                        <p className="font-serif italic text-sm text-slate-800 font-bold select-none">M. Smith, M.D.</p>
                                        <p className="text-slate-500 text-[10px] font-semibold">Signed Electronically • 05/21/2026</p>
                                    </div>
                                    <div className="flex items-center gap-1 bg-blue-50/50 border border-blue-100 text-blue-800 text-[9px] font-extrabold uppercase px-2 py-1 rounded">
                                        <Sparkles className="h-3 w-3 text-blue-600 animate-pulse-glow" />
                                        CareBridge Validated
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Preview Footer */}
                        <div className="p-4 border-t border-slate-100 bg-slate-50/80 flex justify-end gap-3 px-6 shrink-0">
                            <button 
                                onClick={() => setPreviewDoc(null)} 
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs shadow"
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
