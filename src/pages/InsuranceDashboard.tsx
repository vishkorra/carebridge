import React from 'react';
import { CheckCircle, XCircle, FileText, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentVault } from '../components/DocumentVault';

export function InsuranceDashboard() {
    const { request, updateStatus, addNote } = useApp();

    const handleApprove = () => {
        addNote('Insurance: Approved based on medical necessity justification.');
        updateStatus('approved');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Claims Review</h1>
                <p className="text-gray-500">Review pending prior authorization requests.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center font-bold">
                            {request.patientName[0]}
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900">{request.patientName}</h3>
                            <p className="text-sm text-gray-500">Member ID: #8839201</p>
                        </div>
                    </div>
                    <StatusBadge status={request.status} />
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: Request Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Medication</p>
                                <p className="font-medium text-gray-900">{request.medication}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Provider</p>
                                <p className="font-medium text-gray-900">Dr. Smith (NPI: 1234567890)</p>
                            </div>
                        </div>

                        <div className="border rounded-lg overflow-hidden">
                            <div className="bg-gray-50 px-4 py-2 border-b text-sm font-medium text-gray-700">
                                Case Notes & Timeline
                            </div>
                            <div className="p-4 space-y-3 max-h-60 overflow-y-auto">
                                {request.notes.map((note, idx) => (
                                    <div key={idx} className="flex gap-3 text-sm">
                                        <Clock className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                                        <span className="text-gray-600">{note}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {request.status === 'pending_insurance' && (
                            <div className="flex gap-4 pt-4">
                                <button
                                    onClick={handleApprove}
                                    className="flex-1 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 font-medium flex items-center justify-center gap-2 transition-colors"
                                >
                                    <CheckCircle className="h-5 w-5" />
                                    Approve Request
                                </button>
                                <button
                                    className="flex-1 bg-white text-red-600 border border-red-200 px-4 py-3 rounded-lg hover:bg-red-50 font-medium flex items-center justify-center gap-2 transition-colors"
                                >
                                    <XCircle className="h-5 w-5" />
                                    Deny Request
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right: Documents */}
                    <div>
                        <DocumentVault />
                    </div>
                </div>
            </div>
        </div>
    );
}
