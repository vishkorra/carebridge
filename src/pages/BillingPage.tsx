
import React from 'react';
import { CreditCard, AlertCircle, CheckCircle, FileText, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export function BillingPage() {
    const { bill, disputeBill, resolveBill } = useApp();

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Billing & Disputes</h1>
                <p className="text-gray-500">Manage your medical bills and resolve coding errors.</p>
            </div>

            {/* Bill Card */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-gray-100 flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold text-gray-900">{bill.provider}</h3>
                            <span className={cn(
                                "px-2 py-0.5 rounded-full text-xs font-medium border",
                                bill.status === 'active' ? "bg-red-100 text-red-700 border-red-200" :
                                    bill.status === 'disputed_by_patient' ? "bg-orange-100 text-orange-700 border-orange-200" :
                                        "bg-green-100 text-green-700 border-green-200"
                            )}>
                                {bill.status === 'active' ? 'Payment Due' :
                                    bill.status === 'disputed_by_patient' ? 'Dispute in Progress' :
                                        'Resolved'}
                            </span>
                        </div>
                        <p className="text-sm text-gray-500">Service Date: {bill.serviceDate} • Bill ID: {bill.id}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">Amount Due</p>
                        <p className="text-3xl font-bold text-gray-900">${bill.amount.toFixed(2)}</p>
                    </div>
                </div>

                <div className="p-6 bg-gray-50/50">
                    <div className="flex gap-4 items-start">
                        <div className="p-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                            <FileText className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{bill.description}</h4>
                            <p className="text-sm text-gray-500 mt-1">CPT Code: {bill.cptCode}</p>

                            {bill.status === 'active' && (
                                <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-lg flex gap-3">
                                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
                                    <div>
                                        <p className="text-sm font-medium text-red-900">Potential Coding Error Detected</p>
                                        <p className="text-sm text-red-700 mt-1">
                                            This procedure (73721) is often covered if coded as "In-Network".
                                            Your bill shows "Out-of-Network".
                                        </p>
                                    </div>
                                </div>
                            )}

                            {bill.status === 'disputed_by_patient' && (
                                <div className="mt-4 p-4 bg-orange-50 border border-orange-100 rounded-lg flex gap-3">
                                    <ArrowRight className="h-5 w-5 text-orange-600 shrink-0" />
                                    <div>
                                        <p className="text-sm font-medium text-orange-900">Dispute Sent to Provider</p>
                                        <p className="text-sm text-orange-700 mt-1">
                                            We've notified {bill.provider} to review the CPT code.
                                            Expected resolution: 24-48 hours.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {bill.status === 'resolved' && (
                                <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-lg flex gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                                    <div>
                                        <p className="text-sm font-medium text-green-900">Bill Adjusted Successfully</p>
                                        <p className="text-sm text-green-700 mt-1">
                                            The provider corrected the code. Your new balance is ${bill.amount.toFixed(2)}.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                    {bill.status === 'active' && (
                        <button
                            onClick={disputeBill}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium text-sm flex items-center gap-2 transition-colors"
                        >
                            <AlertCircle className="h-4 w-4" />
                            Dispute this Bill
                        </button>
                    )}
                    {/* Hidden "God Mode" button for demo purposes to simulate the doctor fixing it */}
                    {bill.status === 'disputed_by_patient' && (
                        <button
                            onClick={resolveBill}
                            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium text-sm flex items-center gap-2 transition-colors"
                        >
                            <CheckCircle className="h-4 w-4" />
                            (Demo) Simulate Doctor Fix
                        </button>
                    )}
                    {bill.status === 'resolved' && (
                        <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium text-sm">
                            Pay Now
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

