import { Activity, CheckCircle, Calendar, Award, ShieldAlert, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export function CareGapsPage() {
    const { careGaps, toggleCareGap } = useApp();

    const openGapsCount = careGaps.filter(g => g.status === 'open').length;
    const totalGapsCount = careGaps.length;
    const progress = Math.round(((totalGapsCount - openGapsCount) / totalGapsCount) * 100);

    // SVG Circular Progress math
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Header with Circular Score Card */}
            <div className="glass-panel-light rounded-3xl p-6 border border-slate-200/50 shadow-premium flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-3 text-center md:text-left">
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
                        <Activity className="h-7 w-7 text-emerald-500" />
                        Care Gaps &amp; Prevention
                    </h1>
                    <p className="text-slate-500 max-w-md font-semibold text-xs">
                        Address Outstanding HEDIS clinical metrics and routine health checkups to optimize plan compliance.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-700 text-[9px] px-3 py-1.5 rounded-full font-extrabold border border-rose-200/60 uppercase tracking-wider">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
                            <ShieldAlert className="h-3 w-3" />
                            {openGapsCount} Action Items Required
                        </span>
                        <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[9px] px-3 py-1.5 rounded-full font-extrabold border border-emerald-200/60 uppercase tracking-wider">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            <Award className="h-3 w-3" />
                            {totalGapsCount - openGapsCount} Measures Met
                        </span>
                    </div>
                </div>

                {/* Circular Gauge */}
                <div className="flex items-center gap-5 bg-white/40 p-5 rounded-2xl border border-slate-200/55 shadow-sm glass-card-light">
                    <div className="relative h-24 w-24 flex items-center justify-center shrink-0">
                        <svg className="absolute transform -rotate-90 w-full h-full">
                            <circle
                                cx="48"
                                cy="48"
                                r={radius}
                                stroke="rgba(226,232,240,0.8)"
                                strokeWidth="7"
                                fill="transparent"
                            />
                            <circle
                                cx="48"
                                cy="48"
                                r={radius}
                                stroke="url(#hedisGradient)"
                                strokeWidth="7"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                fill="transparent"
                                className="transition-all duration-700 ease-out"
                            />
                            <defs>
                                <linearGradient id="hedisGradient" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor="#10b981" />
                                    <stop offset="100%" stopColor="#14b8a6" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="text-2xl font-extrabold text-slate-800">{progress}%</span>
                    </div>
                    <div>
                        <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">HEDIS Score</p>
                        <p className="text-sm font-extrabold text-slate-800 mt-1">Clinical Compliance</p>
                        <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Goal: 90% or higher</p>
                    </div>
                </div>
            </div>

            {/* Gap List Grid */}
            <div className="grid gap-4">
                {careGaps.map((gap) => {
                    const isClosed = gap.status === 'closed';
                    const isFlu = gap.measureName.toLowerCase().includes('influenza') || gap.measureName.toLowerCase().includes('flu');
                    const isCancer = gap.measureName.toLowerCase().includes('cancer') || gap.measureName.toLowerCase().includes('colorectal') || gap.measureName.toLowerCase().includes('breast');
                    
                    const category = isFlu ? 'Immunization' : isCancer ? 'Preventive Screening' : 'Clinical Metric';

                    return (
                        <div 
                            key={gap.id} 
                            className={cn(
                                "glass-card-light p-5 rounded-2xl transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden group border",
                                isClosed 
                                    ? "border-slate-200/40 bg-white/30 shadow-sm" 
                                    : "border-slate-200/60 shadow-sm hover:border-slate-300/70 hover:-translate-y-0.5 hover:shadow-md"
                            )}
                        >
                            {/* Accent line on left side */}
                            <div className={cn(
                                "absolute left-0 top-0 bottom-0 w-1",
                                isClosed ? "bg-emerald-500" : "bg-rose-500"
                            )} />

                            <div className="flex gap-4 pl-1">
                                <div className={cn(
                                    "h-12 w-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105 duration-300",
                                    isClosed 
                                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                                        : "bg-rose-50 text-rose-600 border border-rose-100"
                                )}>
                                    {isClosed ? <Check className="h-5.5 w-5.5 stroke-[3px]" /> : <Activity className="h-5.5 w-5.5" />}
                                </div>
                                <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-extrabold text-slate-800 text-sm">{gap.measureName}</h3>
                                        <span className={cn(
                                            "inline-flex items-center gap-1 text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border tracking-wider",
                                            isClosed 
                                                ? "bg-emerald-50 text-emerald-700 border-emerald-100/80" 
                                                : "bg-rose-50 text-rose-700 border-rose-100/80"
                                        )}>
                                            <span className={cn("h-1.5 w-1.5 rounded-full", isClosed ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse')} />
                                            {isClosed ? 'Compliant' : 'Action Required'}
                                        </span>
                                        <span className="text-[9px] font-extrabold bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full border border-slate-200/50 uppercase tracking-wider">
                                            {category}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-xl">{gap.description}</p>
                                    <div className="flex items-center gap-4 pt-1 text-[11px] text-slate-400 font-semibold">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                                            Deadline: {gap.dueDate}
                                        </span>
                                        <span className="font-mono bg-slate-50/60 px-1.5 py-0.5 rounded border border-slate-200/30 text-slate-400">
                                            Code: {gap.id}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Operations */}
                            <div className="shrink-0 pl-1 sm:pl-0">
                                {isClosed ? (
                                    <button
                                        onClick={() => toggleCareGap(gap.id)}
                                        className="flex items-center gap-1.5 text-emerald-700 font-bold text-xs px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-100 rounded-xl transition-all shadow-sm active:scale-[0.98]"
                                    >
                                        <CheckCircle className="h-4 w-4" />
                                        Met (Undo)
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => toggleCareGap(gap.id)}
                                        className="px-3.5 py-2 bg-white/80 hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-[0.98]"
                                    >
                                        <CheckCircle className="h-4 w-4 text-slate-400" />
                                        Mark Screened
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
