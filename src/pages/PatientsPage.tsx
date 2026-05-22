import React from 'react';
import { Users, Search, MoreHorizontal } from 'lucide-react';

export function PatientsPage() {
    const patients = [
        { id: 'P-101', name: 'Sarah Connor', dob: '1984-05-12', status: 'Active', lastVisit: '2024-11-20' },
        { id: 'P-102', name: 'John Doe', dob: '1980-08-15', status: 'Active', lastVisit: '2024-10-05' },
        { id: 'P-103', name: 'Jane Smith', dob: '1992-02-28', status: 'Inactive', lastVisit: '2023-12-12' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Patients</h1>
                    <p className="text-gray-500">Manage patient records and history.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search patients..."
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">ID</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">DOB</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Last Visit</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {patients.map((patient) => (
                            <tr key={patient.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                                    <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">
                                        {patient.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    {patient.name}
                                </td>
                                <td className="px-6 py-4 text-gray-500 text-sm">{patient.id}</td>
                                <td className="px-6 py-4 text-gray-500 text-sm">{patient.dob}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${patient.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {patient.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-500 text-sm">{patient.lastVisit}</td>
                                <td className="px-6 py-4 text-gray-400">
                                    <button className="hover:text-gray-600">
                                        <MoreHorizontal className="h-5 w-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
