import React, { useState } from 'react';
import { AlertCircle, CheckCircle, FileText, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentVault } from '../components/DocumentVault';

export function DoctorDashboard() {
    const { request, updateStatus, addNote } = useApp();
    const [justification, setJustification] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addNote(`Doctor: Submitted justification - "${justification}"`);
        updateStatus('pending_insurance');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Provider Portal</h1>
                <p className="text-gray-500">Manage patient requests and prior authorizations.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold">
                            {request.patientName[0]}
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900">{request.patientName}</h3>
                            <p className="text-sm text-gray-500">DOB: 01/15/1980</p>
                        </div>
                    </div>
                    <StatusBadge status={request.status} />
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Request Details & Action */}
                    <div className="space-y-6">
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <h4 className="font-medium text-gray-900 mb-2">Medication Request</h4>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Medication:</span>
                                <span className="font-medium">{request.medication}</span>
                            </div>
                            <div className="flex justify-between text-sm mt-1">
                                <span className="text-gray-500">Reason for Denial:</span>
                                <span className="text-red-600 font-medium">Prior Auth Required (Generic Available)</span>
                            </div>
                        </div>

                        {request.status === 'denied_initial' || request.status === 'action_required_doctor' ? (
                            <div className="border border-emerald-100 bg-emerald-50 rounded-lg p-4">
                                <h4 className="font-semibold text-emerald-900 flex items-center gap-2 mb-4">
                                    <AlertCircle className="h-5 w-5" />
                                    Action Required: Justification
                                </h4>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-emerald-900 mb-1">
                                            Medical Necessity / Reason for Brand Name
                                        </label>
                                        <textarea
                                            value={justification}
                                            onChange={(e) => setJustification(e.target.value)}
                                            className="w-full rounded-md border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                                            rows={3}
                                            placeholder="e.g., Patient has tried and failed generic alternatives..."
                                            required
                                        />
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            type="submit"
                                            className="flex-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center justify-center gap-2 font-medium transition-colors"
                                        >
                                            <Send className="h-4 w-4" />
                                            Submit to Insurance
                                        </button>
                                    </div>
                                    <p className="text-xs text-emerald-700 mt-2">
                                        * Submitting this form will automatically update the patient's status and notify the insurance payer.
                                    </p>
                                </form>
                            </div>
                        ) : (
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center text-gray-500">
                                <CheckCircle className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                                <p>No pending actions for this request.</p>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Document Vault */}
                    <div>
                        <DocumentVault />
                        <div className="mt-4 text-sm text-gray-500">
                            <p>Upload supporting documents (labs, history) here. The insurance reviewer will see them immediately.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
