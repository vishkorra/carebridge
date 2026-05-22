import React from 'react';
import { FileText, Clock, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export function PriorAuthPage() {
    const { request } = useApp();

    // Mock list of requests (including the main one from context)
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

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Prior Authorization Requests</h1>
                <p className="text-gray-500">Track and manage medication and procedure approvals.</p>
            </div>

            <div className="grid gap-4">
                {requests.map((req: any) => (
                    <div key={req.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
                        <div className="flex gap-4">
                            <div className={cn(
                                "h-12 w-12 rounded-full flex items-center justify-center shrink-0",
                                req.status === 'approved' ? "bg-green-100 text-green-600" :
                                    req.status === 'denied' ? "bg-red-100 text-red-600" :
                                        "bg-orange-100 text-orange-600"
                            )}>
                                <FileText className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">{req.medication}</h3>
                                <p className="text-sm text-gray-500">Patient: {req.patientName} • ID: {req.id}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1",
                                req.status === 'approved' ? "bg-green-100 text-green-700 border-green-200" :
                                    req.status === 'denied' ? "bg-red-100 text-red-700 border-red-200" :
                                        "bg-orange-100 text-orange-700 border-orange-200"
                            )}>
                                {req.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                                {req.status === 'denied' && <XCircle className="h-3 w-3" />}
                                {req.status !== 'approved' && req.status !== 'denied' && <Clock className="h-3 w-3" />}
                                {req.status.replace('_', ' ').toUpperCase()}
                            </span>
                            <Link
                                to="/"
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                                title="View Details"
                            >
                                <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
