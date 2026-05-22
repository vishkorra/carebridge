import React, { useEffect, useState } from 'react';
import { MockEHRService } from '../services/MockEHRService';
import type { FHIRPatient, FHIRCondition } from '../types/fhir';
import { CareBridgeOverlay } from '../components/CareBridgeOverlay';

// The "Boring" EHR Page
// Designed to look like legacy software: Dense, Gray, Tabbed.
export function MockEHRPage() {
    const [patient, setPatient] = useState<FHIRPatient | null>(null);
    const [conditions, setConditions] = useState<FHIRCondition[]>([]);
    const [activeTab, setActiveTab] = useState('chart');
    const service = new MockEHRService();

    useEffect(() => {
        // Simulate loading patient P-101
        const loadData = async () => {
            const p = await service.getPatient('P-101');
            const c = await service.getActiveConditions('P-101');
            setPatient(p);
            setConditions(c);
        };
        loadData();
    }, []);

    const [orders, setOrders] = useState<string[]>(['Lisinopril 10mg PO Daily']);

    const handleOverlayAction = (action: string, payload: any) => {
        if (action === 'order_flu_shot') {
            setOrders(prev => [...prev, 'Influenza Vaccine (0.5mL) IM']);
            setActiveTab('orders'); // Switch tab to show the magic
            // Simulate "Flash" effect of data being written
            alert("CareBridge: Auto-filled order for Influenza Vaccine.");
        }
    };

    if (!patient) return <div className="p-8 text-gray-500">Loading LegacyHealth v4.2...</div>;

    return (
        <div className="min-h-screen bg-gray-200 font-sans text-sm">
            {/* Legacy Header */}
            <div className="bg-slate-800 text-white p-2 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-4">
                    <span className="font-bold text-lg tracking-tight">LegacyHealth EHR</span>
                    <span className="bg-slate-700 px-2 py-0.5 rounded text-xs text-slate-300">v4.2.1 (Build 9928)</span>
                </div>
                <div className="text-xs text-slate-400">
                    User: Dr. Smith | Unit: Amb-1 | Session: 44:12
                </div>
            </div>

            {/* Patient Banner */}
            <div className="bg-blue-900 text-white p-3 flex gap-8 items-center border-b-4 border-yellow-500">
                <div>
                    <div className="text-xs text-blue-300 uppercase">Patient Name</div>
                    <div className="font-bold text-xl">{patient.name[0].family}, {patient.name[0].given.join(' ')}</div>
                </div>
                <div>
                    <div className="text-xs text-blue-300 uppercase">DOB / Age</div>
                    <div className="font-mono">{patient.birthDate} (40y)</div>
                </div>
                <div>
                    <div className="text-xs text-blue-300 uppercase">MRN</div>
                    <div className="font-mono">{patient.id}</div>
                </div>
                <div>
                    <div className="text-xs text-blue-300 uppercase">Allergies</div>
                    <div className="text-red-300 font-bold">NKDA</div>
                </div>
            </div>

            {/* Legacy Tabs */}
            <div className="bg-gray-300 border-b border-gray-400 flex gap-1 px-2 pt-2">
                {['Chart Summary', 'Encounters', 'Medications', 'Orders', 'Labs'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab.toLowerCase().split(' ')[0])}
                        className={`px-4 py-1.5 rounded-t-md text-sm font-medium border-t border-l border-r border-gray-400 ${activeTab === tab.toLowerCase().split(' ')[0]
                                ? 'bg-white text-black mb-[-1px] pb-2 z-10'
                                : 'bg-gray-200 text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="p-4 grid grid-cols-12 gap-4">
                {/* Left Sidebar: Problem List */}
                <div className="col-span-3 bg-white border border-gray-400 shadow-sm">
                    <div className="bg-gray-100 p-2 border-b border-gray-300 font-bold text-gray-700 flex justify-between">
                        <span>Problem List</span>
                        <button className="text-blue-800 text-xs underline">Add</button>
                    </div>
                    <ul className="divide-y divide-gray-200">
                        {conditions.map(c => (
                            <li key={c.id} className="p-2 hover:bg-yellow-50 cursor-pointer">
                                <div className="font-medium text-gray-900">{c.code.coding[0].display}</div>
                                <div className="text-xs text-gray-500 font-mono">{c.code.coding[0].code} • {c.clinicalStatus}</div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Center: Content based on Tab */}
                <div className="col-span-9 bg-white border border-gray-400 shadow-sm min-h-[500px] p-4">
                    {activeTab === 'chart' && (
                        <>
                            <h3 className="font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Progress Note - {new Date().toLocaleDateString()}</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Subjective</label>
                                    <textarea className="w-full border border-gray-300 p-2 text-sm h-24 font-mono" defaultValue="Patient presents for follow-up of hypertension. Reports adherence to lisinopril. Denies chest pain or SOB." />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Assessment & Plan</label>
                                    <textarea className="w-full border border-gray-300 p-2 text-sm h-24 font-mono" defaultValue="HTN well controlled. Continue current therapy. Will order lipid panel." />
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'orders' && (
                        <div>
                            <div className="bg-gray-100 p-2 border-b border-gray-300 font-bold text-gray-700 flex justify-between mb-4">
                                <span>Active Orders</span>
                                <button className="text-blue-800 text-xs underline">New Order</button>
                            </div>
                            <table className="w-full text-left border border-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-2 border-b">Order Name</th>
                                        <th className="p-2 border-b">Status</th>
                                        <th className="p-2 border-b">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order, idx) => (
                                        <tr key={idx} className="border-b hover:bg-yellow-50">
                                            <td className="p-2 font-medium">{order}</td>
                                            <td className="p-2 text-gray-500">Signed</td>
                                            <td className="p-2 text-gray-500">{new Date().toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* The Smart Overlay */}
            <CareBridgeOverlay onAction={handleOverlayAction} />
        </div>
    );
}
