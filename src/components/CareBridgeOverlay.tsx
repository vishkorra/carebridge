import React, { useState } from 'react';
import { AlertCircle, CheckCircle, X, ChevronRight, Activity, FileText } from 'lucide-react';

// The "Smart Overlay"
// This component simulates the browser extension/widget that sits ON TOP of the EHR.
interface CareBridgeOverlayProps {
  onAction?: (action: string, payload: any) => void;
}

export function CareBridgeOverlay({ onAction }: CareBridgeOverlayProps) {
    const [isOpen, setIsOpen] = useState(true);
    const [activeAlert, setActiveAlert] = useState<'none' | 'care_gap' | 'prior_auth'>('care_gap');

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50 flex items-center gap-2"
            >
                <div className="font-bold text-xs">CB</div>
                <div className="bg-red-500 w-2 h-2 rounded-full absolute top-2 right-2"></div>
            </button>
        );
    }

    return (
        <div className="fixed top-20 right-4 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 font-sans overflow-hidden animate-in slide-in-from-right-10 duration-300">
            {/* Header */}
            <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="font-bold tracking-tight">CareBridge</div>
                    <span className="bg-blue-500 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-medium">Connected</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-blue-100 hover:text-white">
                    <X className="h-4 w-4" />
                </button>
            </div>

            {/* Context Detection */}
            <div className="bg-blue-50 p-2 text-xs text-blue-800 border-b border-blue-100 flex items-center gap-2">
                <Activity className="h-3 w-3" />
                <span>Detected: <strong>Sarah Connor (P-101)</strong></span>
            </div>

            {/* Main Content */}
            <div className="p-0">
                {/* Alert Item: Care Gap */}
                <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="flex gap-3 items-start">
                        <div className="bg-red-100 text-red-600 p-2 rounded-lg shrink-0">
                            <AlertCircle className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 text-sm">Care Gap Detected</h4>
                            <p className="text-xs text-gray-500 mt-1">Influenza Immunization is overdue.</p>

                            <div className="mt-3 flex gap-2">
                <button 
                  onClick={() => {
                    if (onAction) onAction('order_flu_shot', {});
                    setIsOpen(false); // Auto-close to show the result
                  }}
                  className="flex-1 bg-blue-600 text-white text-xs font-medium py-1.5 rounded hover:bg-blue-700 transition-colors"
                >
                  Auto-Order
                </button>
                <button className="px-2 py-1.5 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-100">
                  Dismiss
                </button>
              </div>
                        </div>
                    </div>
                </div>

                {/* Alert Item: Prior Auth */}
                <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="flex gap-3 items-start">
                        <div className="bg-orange-100 text-orange-600 p-2 rounded-lg shrink-0">
                            <FileText className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 text-sm">Prior Auth Likely</h4>
                            <p className="text-xs text-gray-500 mt-1">Recent diagnosis of Hypertension often requires auth for new meds.</p>
                            <div className="mt-2 flex items-center gap-1 text-blue-600 text-xs font-medium group-hover:underline">
                                Check Eligibility <ChevronRight className="h-3 w-3" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-2 text-[10px] text-center text-gray-400 border-t border-gray-100">
                Powered by CareBridge Intelligence™
            </div>
        </div>
    );
}
