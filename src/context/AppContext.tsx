/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';

export type RequestStatus = 'denied_initial' | 'action_required_doctor' | 'pending_insurance' | 'approved';

export interface Document {
    id: string;
    name: string;
    type: 'pdf' | 'image';
    uploadedBy: 'doctor' | 'patient';
    date: string;
}

export interface Request {
    id: string;
    patientName: string;
    medication: string;
    status: RequestStatus;
    documents: Document[];
    notes: string[];
}

export type DisputeStatus = 'active' | 'disputed_by_patient' | 'resolved';

export interface Bill {
    id: string;
    serviceDate: string;
    description: string;
    provider: string;
    amount: number;
    status: DisputeStatus;
    cptCode: string; // The "wrong" code
}

export interface Referral {
    id: string;
    patientName: string;
    specialistName: string;
    specialty: string;
    reason: string;
    status: 'pending' | 'approved' | 'scheduled' | 'completed';
    date: string;
}

export interface CareGap {
    id: string;
    measureName: string; // e.g., "Breast Cancer Screening"
    status: 'open' | 'closed';
    dueDate: string;
    description: string;
}

interface AppContextType {
    request: Request;
    updateStatus: (status: RequestStatus) => void;
    addDocument: (doc: Document) => void;
    addNote: (note: string) => void;
    bill: Bill;
    disputeBill: () => void;
    resolveBill: () => void;
    referrals: Referral[];
    careGaps: CareGap[];
    toggleCareGap: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    // Initial Mock State: The "Janumet" Scenario
    const [request, setRequest] = useState<Request>({
        id: 'REQ-2024-001',
        patientName: 'Sarah Connor',
        medication: 'Janumet 50/1000mg',
        status: 'denied_initial', // Starts at the pharmacy denial
        documents: [],
        notes: ['Pharmacy: Claim rejected. Code 70: Plan requires Prior Auth.'],
    });

    // Mock "Surprise Bill" State
    const [bill, setBill] = useState<Bill>({
        id: 'BILL-9928',
        serviceDate: '2024-11-10',
        description: 'MRI Right Knee - Out of Network',
        provider: 'City Imaging Center',
        amount: 500.00,
        status: 'active',
        cptCode: '73721',
    });

    // Mock Referrals
    const [referrals] = useState<Referral[]>([
        {
            id: 'REF-101',
            patientName: 'Sarah Connor',
            specialistName: 'Dr. Miles Dyson',
            specialty: 'Cardiology',
            reason: 'Irregular heartbeat evaluation',
            status: 'pending',
            date: '2024-11-20',
        },
        {
            id: 'REF-102',
            patientName: 'Sarah Connor',
            specialistName: 'Dr. Silberman',
            specialty: 'Psychiatry',
            reason: 'Anxiety management',
            status: 'approved',
            date: '2024-10-15',
        }
    ]);

    // Mock Care Gaps
    const [careGaps, setCareGaps] = useState<CareGap[]>([
        {
            id: 'GAP-001',
            measureName: 'Colorectal Cancer Screening',
            status: 'open',
            dueDate: '2024-12-31',
            description: 'Patient is due for a colonoscopy or FIT test.',
        },
        {
            id: 'GAP-002',
            measureName: 'Influenza Immunization',
            status: 'open',
            dueDate: '2024-11-01',
            description: 'Annual flu shot recommended.',
        },
        {
            id: 'GAP-003',
            measureName: 'Breast Cancer Screening',
            status: 'closed',
            dueDate: '2024-06-15',
            description: 'Mammogram completed on 05/20/2024.',
        }
    ]);

    const disputeBill = () => {
        setBill(prev => ({ ...prev, status: 'disputed_by_patient' }));
    };

    const resolveBill = () => {
        setBill(prev => ({ ...prev, status: 'resolved', amount: 20.00, description: 'MRI Right Knee - In Network (Adjusted)' }));
    };

    const toggleCareGap = (id: string) => {
        setCareGaps(prev => prev.map(gap =>
            gap.id === id ? { ...gap, status: gap.status === 'open' ? 'closed' : 'open' } : gap
        ));
    };

    const updateStatus = (status: RequestStatus) => {
        setRequest(prev => ({ ...prev, status }));
    };

    const addDocument = (doc: Document) => {
        setRequest(prev => ({ ...prev, documents: [...prev.documents, doc] }));
    };

    const addNote = (note: string) => {
        setRequest(prev => ({ ...prev, notes: [...prev.notes, note] }));
    };

    return (
        <AppContext.Provider value={{ request, updateStatus, addDocument, addNote, bill, disputeBill, resolveBill, referrals, careGaps, toggleCareGap }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
