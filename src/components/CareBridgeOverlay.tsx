import { useState } from 'react';
import { 
    AlertCircle, 
    CheckCircle, 
    X, 
    Activity, 
    FileText, 
    Sparkles, 
    Loader2, 
    ArrowRight 
} from 'lucide-react';

interface CareBridgeOverlayProps {
    onAction?: (action: string, payload: unknown) => void;
}

export function CareBridgeOverlay({ onAction }: CareBridgeOverlayProps) {
    const [isOpen, setIsOpen] = useState(true);
    const [isOrdering, setIsOrdering] = useState(false);
    const [orderStage, setOrderStage] = useState<string>('');
    const [orderCompleted, setOrderCompleted] = useState(false);

    const handleAutoOrder = () => {
        setIsOrdering(true);
        setOrderStage('Verifying immunization registry...');
        
        setTimeout(() => {
            setOrderStage('Authorizing order with Dr. Smith\'s NPI...');
            
            setTimeout(() => {
                setOrderStage('Injecting order into LegacyHealth EHR...');
                
                setTimeout(() => {
                    setIsOrdering(false);
                    setOrderCompleted(true);
                    
                    // Trigger parent action
                    if (onAction) onAction('order_flu_shot', {});
                }, 1000);
            }, 1000);
        }, 1000);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-[#ff5a1f] hover:bg-[#ff6b2b] text-white p-4 rounded-2xl shadow-xl hover:shadow-[#ff5a1f]/25 hover:scale-105 active:scale-95 transition-all z-50 flex items-center gap-3 border border-white/10"
            >
                <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </div>
                <div className="flex items-center gap-1.5 font-sans">
                    <Sparkles className="h-4 w-4 text-orange-200" />
                    <span className="font-extrabold text-xs tracking-tight">InSTinct AI Active</span>
                </div>
            </button>
        );
    }

    return (
        <div className="fixed top-24 right-6 w-80 glass-panel rounded-2xl shadow-premium border border-white/10 z-50 font-sans overflow-hidden animate-in slide-in-from-right-8 duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#ff5a1f] to-orange-700 text-white p-4 flex justify-between items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full translate-x-8 -translate-y-8" />
                <div className="flex items-center gap-2">
                    <div className="h-7 w-7 bg-white/10 rounded-lg flex items-center justify-center border border-white/15">
                        <Sparkles className="h-4 w-4 text-orange-200" />
                    </div>
                    <div>
                        <h4 className="font-extrabold text-xs tracking-tight">InSTinct Assistant</h4>
                        <span className="text-[9px] text-orange-200 flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            EHR Linked • Live Sync
                        </span>
                    </div>
                </div>
                <button 
                    onClick={() => setIsOpen(false)} 
                    className="text-orange-100 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>

            {/* Context Detection Bar */}
            <div className="bg-white/3 p-2.5 px-4 text-[10px] text-slate-350 border-b border-white/5 flex items-center justify-between font-bold">
                <div className="flex items-center gap-2">
                    <Activity className="h-3.5 w-3.5 text-[#ff5a1f]" />
                    <span>Patient Context: Sarah Connor</span>
                </div>
                <span className="bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">P-101</span>
            </div>

            {/* Panel Body */}
            <div className="divide-y divide-white/5 p-0">
                
                {/* ALERT 1: CARE GAP */}
                <div className="p-4 hover:bg-white/2 transition-colors">
                    <div className="flex gap-3 items-start">
                        <div className={`p-2 rounded-xl shrink-0 ${orderCompleted ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                            {orderCompleted ? <CheckCircle className="h-4.5 w-4.5" /> : <AlertCircle className="h-4.5 w-4.5" />}
                        </div>
                        
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                                <h5 className="font-extrabold text-xs text-white">Care Gap Alert</h5>
                                {!orderCompleted && <span className="bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase">Overdue</span>}
                            </div>
                            
                            <p className="text-[11px] text-slate-350 leading-normal font-semibold">
                                <strong>Influenza Immunization</strong> is overdue for Sarah Connor (Last given: 10/2024).
                            </p>

                            {isOrdering ? (
                                <div className="bg-white/3 border border-white/5 p-2.5 rounded-xl space-y-1.5 mt-2">
                                    <div className="flex items-center gap-2 text-[10px] text-orange-200 font-bold">
                                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#ff5a1f]" />
                                        <span>Auto-ordering flu vaccine...</span>
                                    </div>
                                    <p className="text-[9px] text-[#ff5a1f] font-semibold italic pl-5">{orderStage}</p>
                                </div>
                            ) : orderCompleted ? (
                                <div className="bg-emerald-500/10 border border-emerald-500/25 p-2.5 rounded-xl flex items-center gap-2 mt-2 text-[10px] text-emerald-400 font-bold animate-in fade-in duration-300">
                                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                                    <span>EHR Order Created Successfully!</span>
                                </div>
                            ) : (
                                <div className="flex gap-2 pt-1.5">
                                    <button 
                                        onClick={handleAutoOrder}
                                        className="flex-1 bg-[#ff5a1f] hover:bg-[#ff6b2b] text-white text-[10px] font-bold py-1.5 rounded-xl shadow-lg shadow-[#ff5a1f]/10 transition-all active:scale-[0.97]"
                                    >
                                        Auto-Order Rx
                                    </button>
                                    <button className="px-3 py-1.5 border border-white/10 text-slate-400 rounded-xl text-[10px] font-bold hover:bg-white/5 transition-colors">
                                        Ignore
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ALERT 2: PRIOR AUTH ADVISORY */}
                <div className="p-4 hover:bg-white/2 transition-colors">
                    <div className="flex gap-3 items-start">
                        <div className="bg-orange-500/10 text-orange-400 p-2 rounded-xl border border-orange-500/20 shrink-0">
                            <FileText className="h-4.5 w-4.5" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                                <h5 className="font-extrabold text-xs text-white">Prior Auth Advisory</h5>
                                <span className="bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase">Required</span>
                            </div>
                            
                            <p className="text-[11px] text-slate-350 leading-normal font-semibold">
                                Sarah Connor has a diagnosis of Type 2 Diabetes. Metformin formulation changes to <strong>Janumet</strong> will trigger insurance PA rejection.
                            </p>

                            <button 
                                onClick={() => {
                                    if (onAction) onAction('check_eligibility', {});
                                }}
                                className="flex items-center gap-1 text-[#ff5a1f] hover:text-[#ff6b2b] text-[10px] font-bold group pt-1.5"
                            >
                                Run 270 Benefits Check 
                                <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-white/2 p-3 text-[9px] text-center text-slate-500 border-t border-white/5 font-semibold tracking-wide">
                Security Verified • HIPAA Audited
            </div>
        </div>
    );
}
