import { useState } from 'react';
import { FileText, Clock, XCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export function PriorAuthPage() {
    const { request } = useApp();
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

    const requests = [
        request,
        {
            id: 'REQ-2023-099',
            patientName: 'John Doe',
            medication: 'Lipitor 20mg',
            status: 'approved',
            date: '2024-10-10',
        },
        {
            id: 'REQ-2023-098',
            patientName: 'Jane Smith',
            medication: 'Ozempic',
            status: 'denied',
            date: '2024-09-15',
        }
    ];

    const filteredRequests = requests.filter(req => {
        if (filter === 'pending') return req.status !== 'approved' && req.status !== 'denied';
        if (filter === 'approved') return req.status === 'approved';
        return true;
    });

    return (
        <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight text-gradient-emerald flex items-center gap-2.5">
                        <FileText className="h-7 w-7 text-emerald-500" />
                        Prior Authorizations
                    </h1>
                    <p className="text-slate-500 mt-1 font-semibold text-xs">Track and manage active medication approvals and justifications forwarded to payers.</p>
                </div>
            </div>

            {/* Filter controls */}
            <div className="flex gap-1.5 glass-panel-light p-1.5 rounded-2xl border border-slate-200/50 shadow-sm w-fit">
                {(['all', 'pending', 'approved'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                            "px-4 py-2 text-[10px] font-extrabold rounded-xl transition-all uppercase tracking-wider",
                            filter === f
                                ? "bg-white text-emerald-700 shadow-sm border border-emerald-200/50"
                                : "text-slate-400 hover:text-slate-700"
                        )}
                    >
                        {f === 'all' ? `All Cases (${requests.length})` :
                         f === 'pending' ? `Pending (${requests.filter(r => r.status !== 'approved' && r.status !== 'denied').length})` :
                         `Approved (${requests.filter(r => r.status === 'approved').length})`}
                    </button>
                ))}
            </div>

            {/* List */}
            <div className="grid gap-4">
                {filteredRequests.map((req: { id: string; patientName: string; medication: string; status: string; date?: string }) => {
                    const isApproved = req.status === 'approved';
                    const isDenied = req.status === 'denied';
                    const isPending = !isApproved && !isDenied;

                    return (
                        <div 
                            key={req.id} 
                            className={cn(
                                "glass-card-light p-5 rounded-2xl border transition-all duration-300 flex justify-between items-center group relative overflow-hidden",
                                isApproved ? "border-slate-200/50 shadow-sm hover:shadow-glow-emerald-light" : 
                                isDenied ? "border-slate-200/40 shadow-sm opacity-75" : 
                                "border-slate-200/60 shadow-sm hover:border-emerald-300/70 hover:shadow-glow-emerald-light hover:-translate-y-0.5"
                            )}
                        >
                            {/* Left indicator accent */}
                            <div className={cn(
                                "absolute left-0 top-0 bottom-0 w-1",
                                isApproved ? "bg-green-500" : isDenied ? "bg-red-500" : "bg-amber-500"
                            )} />

                            <div className="flex gap-4 items-center pl-1">
                                <div className={cn(
                                    "h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border shadow-sm",
                                    isApproved ? "bg-green-50 text-green-600 border-green-100" :
                                    isDenied ? "bg-red-50 text-red-600 border-red-100" :
                                    "bg-amber-50 text-amber-600 border-amber-100"
                                )}>
                                    <FileText className="h-5.5 w-5.5" />
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors">{req.medication}</h3>
                                    <p className="text-xs text-slate-500 font-semibold">Patient: {req.patientName} • Case ID: {req.id}</p>
                                    <p className="text-[10px] text-slate-400 font-semibold">Requested Date: {req.date || 'May 21, 2026'}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={cn(
                                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase border tracking-wider",
                                    isApproved ? "bg-emerald-50 text-emerald-700 border-emerald-200/60" :
                                    isDenied ? "bg-red-50 text-red-700 border-red-200/60" :
                                    "bg-amber-50 text-amber-700 border-amber-200/60"
                                )}>
                                    <span className={cn(
                                        "h-1.5 w-1.5 rounded-full",
                                        isApproved ? 'bg-emerald-500' : isDenied ? 'bg-red-500' : 'bg-amber-500 animate-pulse'
                                    )} />
                                    {isApproved && <ShieldCheck className="h-3 w-3" />}
                                    {isDenied && <XCircle className="h-3 w-3" />}
                                    {isPending && <Clock className="h-3 w-3" />}
                                    {req.status.replace('_', ' ')}
                                </span>
                                <Link
                                    to="/"
                                    className="h-9 w-9 bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-slate-400 hover:text-emerald-700 rounded-xl flex items-center justify-center transition-all shadow-sm active:scale-95"
                                    title="View Case Workspace"
                                >
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
