import { useState } from 'react';
import { 
    CheckCircle, 
    X, 
    Activity, 
    Sparkles, 
    Loader2, 
    ArrowRight 
} from 'lucide-react';

interface InSTinctOverlayProps {
    onAction?: (action: string, payload: unknown) => void;
}

export function InSTinctOverlay({ onAction }: InSTinctOverlayProps) {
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
                className="absolute bottom-6 right-6 bg-[#ff5a1f] hover:bg-[#ff6b2b] text-white p-4 rounded-2xl shadow-xl hover:shadow-[#ff5a1f]/25 hover:scale-105 active:scale-95 transition-all z-50 flex items-center gap-3 border border-white/10"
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
        <div className="absolute top-24 right-6 w-80 glass-panel rounded-2xl shadow-premium border border-white/10 z-50 font-sans overflow-hidden animate-in slide-in-from-right-8 duration-300">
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
                    <div className="flex justify-between items-start mb-2">
                        <span className="font-extrabold text-[10px] text-[#ff5a1f] bg-[#ff5a1f]/10 border border-[#ff5a1f]/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Care Gap Detected
                        </span>
                        <span className="text-[9px] text-slate-500 font-bold">Influenza Immunization</span>
                    </div>
                    <p className="text-xs text-white font-bold leading-snug">Patient is due for annual flu shot.</p>
                    <p className="text-[10.5px] text-slate-450 mt-1 font-semibold leading-relaxed">
                        BCBS preventive care rules recommend immunization before winter season.
                    </p>
                    
                    <div className="mt-3">
                        {orderCompleted ? (
                            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center gap-2.5">
                                <CheckCircle className="h-4 w-4 text-emerald-450" />
                                <span className="text-[10px] text-emerald-400 font-extrabold uppercase">Order Signed &amp; Compiled</span>
                            </div>
                        ) : isOrdering ? (
                            <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center gap-2.5 text-slate-300 font-mono text-[9px]">
                                <Loader2 className="h-4 w-4 animate-spin text-[#ff5a1f]" />
                                <span>{orderStage}</span>
                            </div>
                        ) : (
                            <button
                                onClick={handleAutoOrder}
                                className="w-full bg-[#ff5a1f] hover:bg-[#ff6b2b] text-white text-[10px] font-extrabold uppercase tracking-wider py-2.5 rounded-xl shadow-lg shadow-[#ff5a1f]/10 transition-all flex items-center justify-center gap-1.5 active:scale-98"
                            >
                                Auto-Order Vaccine
                                <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* ALERT 2: FORMULARY ALTERNATIVE */}
                <div className="p-4 hover:bg-white/2 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                        <span className="font-extrabold text-[10px] text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Formulary Check
                        </span>
                        <span className="text-[9px] text-slate-500 font-bold">Janumet 50/1000mg</span>
                    </div>
                    <p className="text-xs text-white font-bold leading-snug">Prior Authorization required by BCBS.</p>
                    <p className="text-[10.5px] text-slate-450 mt-1 font-semibold leading-relaxed">
                        Step therapy rules require Metformin trial. Patient EHR shows Metformin GI intolerance.
                    </p>
                    
                    <div className="mt-3">
                        <button
                            onClick={() => onAction && onAction('check_eligibility', {})}
                            className="w-full bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-[10px] font-extrabold uppercase tracking-wider py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-98"
                        >
                            Open Clean Rx Engine
                            <ArrowRight className="h-3.5 w-3.5 text-[#ff5a1f]" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
