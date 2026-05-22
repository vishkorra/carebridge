import React from 'react';
import { Shield, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export function ClaimsPage() {
    const { request } = useApp();

    // Mock list of claims
    const claims = [
        request,
        {
            id: 'CLM-2024-882',
            patientName: 'Michael Scott',
            medication: 'Physical Therapy',
            status: 'approved',
            date: '2024-11-18',
        },
        {
            id: 'CLM-2024-883',
            patientName: 'Pam Beesly',
            medication: 'Prenatal Vitamins',
            status: 'pending_insurance',
            date: '2024-11-19',
        }
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Claims Review</h1>
                <p className="text-gray-500">Process incoming claims and authorization requests.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Claim ID</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Patient</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Service/Medication</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {claims.map((claim: any) => (
                            <tr key={claim.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-sm font-mono text-gray-500">{claim.id}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{claim.patientName}</td>
                                <td className="px-6 py-4 text-gray-600">{claim.medication}</td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-2 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1",
                                        claim.status === 'approved' ? "bg-green-100 text-green-700 border-green-200" :
                                            claim.status === 'denied' ? "bg-red-100 text-red-700 border-red-200" :
                                                "bg-blue-100 text-blue-700 border-blue-200"
                                    )}>
                                        {claim.status === 'approved' ? <CheckCircle className="h-3 w-3" /> :
                                            claim.status === 'denied' ? <AlertCircle className="h-3 w-3" /> :
                                                <Clock className="h-3 w-3" />}
                                        {claim.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <Link to="/" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                        Review
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
