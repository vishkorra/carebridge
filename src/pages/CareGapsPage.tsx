import React from 'react';
import { Activity, CheckCircle, AlertTriangle, Calendar, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export function CareGapsPage() {
    const { careGaps, toggleCareGap } = useApp();

    const openGaps = careGaps.filter(g => g.status === 'open').length;
    const totalGaps = careGaps.length;
    const progress = Math.round(((totalGaps - openGaps) / totalGaps) * 100);

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Care Gaps & Prevention</h1>
                    <p className="text-gray-500">Manage HEDIS measures and preventative health screenings.</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-gray-500 mb-1">Compliance Score</p>
                    <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-emerald-500 transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <span className="text-xl font-bold text-gray-900">{progress}%</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-4">
                {careGaps.map((gap) => (
                    <div key={gap.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
                        <div className="flex gap-4">
                            <div className={cn(
                                "h-12 w-12 rounded-full flex items-center justify-center shrink-0",
                                gap.status === 'closed' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                            )}>
                                {gap.status === 'closed' ? <CheckCircle className="h-6 w-6" /> : <Activity className="h-6 w-6" />}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-gray-900">{gap.measureName}</h3>
                                    {gap.status === 'open' && (
                                        <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs font-medium rounded-full border border-rose-200">
                                            Action Required
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-500 mt-0.5">{gap.description}</p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        Due: {gap.dueDate}
                                    </span>
                                    <span className="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">
                                        {gap.id}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            {gap.status === 'open' ? (
                                <button
                                    onClick={() => toggleCareGap(gap.id)}
                                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium text-sm flex items-center gap-2 transition-colors shadow-sm"
                                >
                                    <CheckCircle className="h-4 w-4 text-gray-400" />
                                    Mark as Done
                                </button>
                            ) : (
                                <button
                                    onClick={() => toggleCareGap(gap.id)}
                                    className="flex items-center gap-2 text-emerald-600 font-medium text-sm px-4 py-2 bg-emerald-50 rounded-lg border border-emerald-100 hover:bg-emerald-100 transition-colors"
                                >
                                    <CheckCircle className="h-4 w-4" />
                                    Gap Closed (Undo)
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
