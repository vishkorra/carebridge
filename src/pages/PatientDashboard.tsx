import React from 'react';
import { AlertCircle, CheckCircle, Clock, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentVault } from '../components/DocumentVault';

export function PatientDashboard() {
    const { request } = useApp();

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">My Prescriptions</h1>
                <p className="text-gray-500">Track the status of your medication requests.</p>
            </div>

            {/* Active Request Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-start">
                    <div className="flex gap-4">
                        <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">{request.medication}</h3>
                            <p className="text-sm text-gray-500">Prescribed by Dr. Smith</p>
                        </div>
                    </div>
                    <StatusBadge status={request.status} />
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Timeline / Status Info */}
                    <div className="space-y-6">
                        <h4 className="font-medium text-gray-900 flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-500" />
                            Request Timeline
                        </h4>

                        <div className="relative border-l-2 border-gray-200 ml-2 space-y-8 pl-6 pb-2">
                            {/* Step 1: Pharmacy */}
                            <div className="relative">
                                <div className="absolute -left-[31px] h-4 w-4 rounded-full bg-red-500 border-2 border-white ring-2 ring-red-100"></div>
                                <p className="text-sm font-medium text-gray-900">Pharmacy Denied Request</p>
                                <p className="text-xs text-gray-500 mt-1">Reason: Prior Authorization Required</p>
                            </div>

                            {/* Step 2: Doctor */}
                            <div className="relative">
                                <div className={`absolute -left-[31px] h-4 w-4 rounded-full border-2 border-white ring-2 ${['action_required_doctor', 'pending_insurance', 'approved'].includes(request.status)
                                        ? 'bg-blue-500 ring-blue-100'
                                        : 'bg-gray-200 ring-gray-100'
                                    }`}></div>
                                <p className={`text-sm font-medium ${['action_required_doctor', 'pending_insurance', 'approved'].includes(request.status) ? 'text-gray-900' : 'text-gray-400'}`}>
                                    Doctor Review
                                </p>
                                {request.status === 'denied_initial' && (
                                    <div className="mt-2 p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 flex gap-2 items-start">
                                        <AlertCircle className="h-4 w-4 shrink-0" />
                                        <span>Action Required: Your doctor needs to submit a justification form.</span>
                                    </div>
                                )}
                            </div>

                            {/* Step 3: Insurance */}
                            <div className="relative">
                                <div className={`absolute -left-[31px] h-4 w-4 rounded-full border-2 border-white ring-2 ${['pending_insurance', 'approved'].includes(request.status)
                                        ? 'bg-blue-500 ring-blue-100'
                                        : 'bg-gray-200 ring-gray-100'
                                    }`}></div>
                                <p className={`text-sm font-medium ${['pending_insurance', 'approved'].includes(request.status) ? 'text-gray-900' : 'text-gray-400'}`}>
                                    Insurance Review
                                </p>
                            </div>

                            {/* Step 4: Approval */}
                            <div className="relative">
                                <div className={`absolute -left-[31px] h-4 w-4 rounded-full border-2 border-white ring-2 ${request.status === 'approved'
                                        ? 'bg-green-500 ring-green-100'
                                        : 'bg-gray-200 ring-gray-100'
                                    }`}></div>
                                <p className={`text-sm font-medium ${request.status === 'approved' ? 'text-gray-900' : 'text-gray-400'}`}>
                                    Approved
                                </p>
                                {request.status === 'approved' && (
                                    <div className="mt-2 p-3 bg-green-50 text-green-700 text-xs rounded-lg border border-green-100 flex gap-2 items-start">
                                        <CheckCircle className="h-4 w-4 shrink-0" />
                                        <span>Ready for pickup at CVS Pharmacy</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Document Vault */}
                    <div>
                        <DocumentVault readOnly={true} />
                        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <h5 className="text-sm font-semibold text-blue-900 mb-1">Why is this here?</h5>
                            <p className="text-xs text-blue-700">
                                This vault allows your Doctor and Insurance to share documents instantly, so you don't have to be the messenger.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
