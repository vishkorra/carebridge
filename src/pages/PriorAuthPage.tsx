import { useState } from 'react';
import { FileText, ArrowRight, Sparkles } from 'lucide-react';
import { useApp, type RequestStatus } from '../context/AppContext';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../components/StatusBadge';

export function PriorAuthPage() {
    const { request } = useApp();
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');
    const [toastMessage, setToastMessage] = useState('');

    const triggerToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 3500);
    };

    const requests = [
        request,
        {
            id: 'REQ-2026-099', // Updated to 2026 PA-2
            patientName: 'John Doe',
            medication: 'Lipitor 20mg',
            status: 'approved' as RequestStatus,
            date: '2026-05-10', // Aligned years to 2026 PA-2
        },
        {
            id: 'REQ-2026-098', // Updated to 2026 PA-2
            patientName: 'Jane Smith',
            medication: 'Ozempic',
            status: 'denied_initial' as RequestStatus,
            date: '2026-05-15', // Aligned years to 2026 PA-2
        }
    ];

    const filteredRequests = requests.filter(req => {
        if (filter === 'pending') return req.status !== 'approved' && req.status !== 'denied_initial';
        if (filter === 'approved') return req.status === 'approved';
        return true;
    });

    return (
        <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300 relative">
            {/* Custom Toast Alert */}
            {toastMessage && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#121418] border border-orange-500/30 text-white px-4 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <Sparkles className="h-4 w-4 text-[#ff5a1f] shrink-0 animate-pulse" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider">{toastMessage}</span>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gradient-emerald flex items-center gap-2.5">
                        <FileText className="h-7 w-7 text-emerald-400" />
                        Prior Authorizations
                    </h1>
                    <p className="text-slate-400 mt-1 font-semibold text-xs">Track and manage active medication approvals and justifications forwarded to payers.</p>
                </div>
            </div>

            {/* Filter controls */}
            <div className="flex gap-1.5 glass-panel p-1.5 rounded-2xl border border-white/5 shadow-sm w-fit">
                {(['all', 'pending', 'approved'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                             "px-4 py-2 text-[10px] font-extrabold rounded-xl transition-all uppercase tracking-wider",
                             filter === f
                                 ? "bg-[#121418] text-emerald-400 shadow-sm border border-emerald-500/20"
                                 : "text-slate-400 hover:text-white"
                        )}
                    >
                        {f === 'all' ? `All Cases (${requests.length})` :
                         f === 'pending' ? `In Review (${requests.filter(r => r.status !== 'approved' && r.status !== 'denied_initial').length})` : // PA-1 filter label
                         `Approved (${requests.filter(r => r.status === 'approved').length})`}
                    </button>
                ))}
            </div>

            {/* List */}
            <div className="grid gap-4">
                {filteredRequests.map((req: { id: string; patientName: string; medication: string; status: string; date?: string }) => {
                    const isApproved = req.status === 'approved';
                    const isDenied = req.status === 'denied_initial';
                    const isActiveCase = req.id === request.id;

                    return (
                        <div 
                            key={req.id} 
                            className={cn(
                                "glass-card p-5 rounded-2xl border transition-all duration-300 flex justify-between items-center group relative overflow-hidden",
                                isApproved ? "border-emerald-500/10 bg-emerald-500/2 shadow-sm hover:shadow-glow-emerald-light" : 
                                isDenied ? "border-rose-500/10 bg-rose-500/5 shadow-sm hover:border-rose-500/30 hover:shadow-glow-rose-light hover:-translate-y-0.5" : // Improved denied card styling (PA-4)
                                "border-white/5 shadow-sm hover:border-[#ff5a1f]/20 hover:shadow-glow-emerald-light hover:-translate-y-0.5"
                            )}
                        >
                            {/* Left indicator accent */}
                            <div className={cn(
                                "absolute left-0 top-0 bottom-0 w-1",
                                isApproved ? "bg-emerald-500" : isDenied ? "bg-rose-500" : "bg-[#ff5a1f]"
                            )} />

                            <div className="flex gap-4 items-center pl-1">
                                <div className={cn(
                                    "h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border shadow-sm",
                                    isApproved ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                    isDenied ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : // Fixed rose-455 (PA-4)
                                    "bg-[#ff5a1f]/10 text-[#ff5a1f] border-[#ff5a1f]/20"
                                )}>
                                    <FileText className="h-5.5 w-5.5" />
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">{req.medication}</h3>
                                    <p className="text-xs text-slate-400 font-semibold">Patient: {req.patientName} • Case ID: {req.id}</p>
                                    <p className="text-[10px] text-slate-500 font-semibold">Requested Date: {req.date || 'May 21, 2026'}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <StatusBadge status={req.status as RequestStatus} />
                                {isActiveCase ? (
                                    <Link
                                        to="/"
                                        className="h-9 w-9 bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400 rounded-xl flex items-center justify-center transition-all shadow-sm active:scale-95"
                                        title="View Case Workspace"
                                    >
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                ) : (
                                    <button
                                        onClick={() => triggerToast(`Case workspace is only configured for Sarah Connor (${request.id}) in this demo.`)} // Fixed dead link PA-3
                                        className="h-9 w-9 bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400 rounded-xl flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer text-xs"
                                        title="Case details restricted"
                                    >
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
