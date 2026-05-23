/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';

export type RequestStatus = 'denied_initial' | 'action_required_doctor' | 'pending_insurance' | 'approved';
export type Role = 'patient' | 'doctor' | 'insurance' | 'pharmacy';

export interface Document {
    id: string;
    name: string;
    type: 'pdf' | 'image';
    uploadedBy: 'doctor' | 'patient';
    date: string;
}

export interface NoteEntry {
    text: string;
    timestamp: string;
}

export interface Request {
    id: string;
    patientName: string;
    medication: string;
    status: RequestStatus;
    documents: Document[];
    notes: NoteEntry[];
}

export interface CodingCodeSuggestion {
    code: string;
    display: string;
    category: 'ICD-10' | 'CPT';
    confidence: number;
    status: 'pending' | 'approved' | 'rejected' | 'queried';
    textSnippet: string;
}

export interface CodingEncounter {
    id: string;
    patientName: string;
    date: string;
    subjective: string;
    assessment: string;
    codes: CodingCodeSuggestion[];
    grcChecked: boolean;
    queryHistory: string[];
    submitted: boolean;
}

export interface AuthPacket {
    id: string;
    patientName: string;
    drug: string;
    status: 'pending_verification' | 'extracted' | 'masked' | 'submitted' | 'approved' | 'denied';
    failedAlternative: string;
    alternativeGIIntolerance: boolean;
    hba1cValue: string;
    maskedSections: string[];
    submittedPayload?: string;
    submittedAt?: string;
}

interface AppContextType {
    request: Request;
    updateStatus: (status: RequestStatus) => void;
    addDocument: (doc: Document) => void;
    addNote: (note: string) => void;
    codingEncounters: CodingEncounter[];
    updateCodingCodeStatus: (encounterId: string, codeStr: string, status: 'pending' | 'approved' | 'rejected' | 'queried') => void;
    addCoderQuery: (encounterId: string, query: string) => void;
    submitCodingClaim: (encounterId: string) => void;
    updateCodingNotes: (encounterId: string, subjective: string, assessment: string) => void;
    authPackets: AuthPacket[];
    addAuthPacket: (packet: AuthPacket) => void;
    updateAuthPacketStatus: (packetId: string, status: AuthPacket['status']) => void;
    rxDispensed: boolean;
    setRxDispensed: (dispensed: boolean) => void;
    currentRole: Role;
    setCurrentRole: (role: Role) => void;
    resetDemo: () => void;
}

const INITIAL_REQUEST: Request = {
    id: 'REQ-2024-001',
    patientName: 'Sarah Connor',
    medication: 'Janumet 50/1000mg',
    status: 'denied_initial',
    documents: [],
    notes: [
        { text: 'Pharmacy: Claim rejected. Code 70: Plan requires Prior Auth.', timestamp: '10:42 AM' }
    ],
};

const INITIAL_CODING_ENCOUNTERS: CodingEncounter[] = [
    {
        id: 'ENC-4029',
        patientName: 'Sarah Connor',
        date: '2026-05-21',
        subjective: 'Patient Sarah Connor presents for follow-up of hypertension. Reports good adherence to Lisinopril 10mg. Reports mild stomach discomfort and diarrhea when Metformin was trialed. Discussed Metformin discontinuation.',
        assessment: '1. Essential primary hypertension (I10) - Controlled on Lisinopril.\n2. Type 2 Diabetes Mellitus (E11.9) - Metformin trialed and discontinued due to severe gastrointestinal intolerance. Plan to initiate combination Janumet therapy to improve glycemic control while mitigating side effects. Prior Authorization required.\n3. Outpatient Office Visit (99214) - Moderate complexity evaluation and management.',
        codes: [
            {
                code: 'I10',
                display: 'Essential primary hypertension',
                category: 'ICD-10',
                confidence: 0.98,
                status: 'pending',
                textSnippet: 'essential primary hypertension',
            },
            {
                code: 'E11.9',
                display: 'Type 2 Diabetes Mellitus without complications',
                category: 'ICD-10',
                confidence: 0.95,
                status: 'pending',
                textSnippet: 'Type 2 Diabetes Mellitus',
            },
            {
                code: '99214',
                display: 'Office or other outpatient visit, 30-39 minutes',
                category: 'CPT',
                confidence: 0.92,
                status: 'pending',
                textSnippet: 'Outpatient Office Visit',
            }
        ],
        grcChecked: false,
        queryHistory: [],
        submitted: false,
    }
];

const INITIAL_AUTH_PACKETS: AuthPacket[] = [
    {
        id: 'REQ-2024-001',
        patientName: 'Sarah Connor',
        drug: 'Janumet 50/1000mg',
        status: 'pending_verification',
        failedAlternative: 'Metformin 500mg PO',
        alternativeGIIntolerance: true,
        hba1cValue: '8.4% (Dated: 2026-05-10)',
        maskedSections: [],
    }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [request, setRequest] = useState<Request>(() => JSON.parse(JSON.stringify(INITIAL_REQUEST)));
    const [codingEncounters, setCodingEncounters] = useState<CodingEncounter[]>(() => JSON.parse(JSON.stringify(INITIAL_CODING_ENCOUNTERS)));
    const [authPackets, setAuthPackets] = useState<AuthPacket[]>(() => JSON.parse(JSON.stringify(INITIAL_AUTH_PACKETS)));
    const [rxDispensed, setRxDispensed] = useState<boolean>(false);
    const [currentRole, setCurrentRole] = useState<Role>('patient');

    const updateStatus = (status: RequestStatus) => {
        setRequest(prev => ({ ...prev, status }));
        // Sync the prior auth packet state
        setAuthPackets(prev => prev.map(pkt => {
            if (pkt.id === request.id) {
                let pktStatus: AuthPacket['status'] = pkt.status;
                if (status === 'approved') pktStatus = 'approved';
                else if (status === 'pending_insurance') pktStatus = 'submitted';
                else if (status === 'action_required_doctor') pktStatus = 'pending_verification';
                else if (status === 'denied_initial') pktStatus = 'denied';
                return { ...pkt, status: pktStatus };
            }
            return pkt;
        }));
    };

    const addDocument = (doc: Document) => {
        setRequest(prev => ({ ...prev, documents: [...prev.documents, doc] }));
    };

    const addNote = (noteText: string) => {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setRequest(prev => ({ 
            ...prev, 
            notes: [...prev.notes, { text: noteText, timestamp }] 
        }));
    };

    // Coding Handlers
    const updateCodingCodeStatus = (encounterId: string, codeStr: string, status: 'pending' | 'approved' | 'rejected' | 'queried') => {
        setCodingEncounters(prev => prev.map(enc => {
            if (enc.id !== encounterId) return enc;
            return {
                ...enc,
                codes: enc.codes.map(c => c.code === codeStr ? { ...c, status } : c)
            };
        }));
    };

    const addCoderQuery = (encounterId: string, query: string) => {
        setCodingEncounters(prev => prev.map(enc => {
            if (enc.id !== encounterId) return enc;
            return {
                ...enc,
                queryHistory: [...enc.queryHistory, query],
                codes: enc.codes.map(c => c.status === 'pending' ? { ...c, status: 'queried' } : c)
            };
        }));
    };

    const submitCodingClaim = (encounterId: string) => {
        setCodingEncounters(prev => prev.map(enc => {
            if (enc.id !== encounterId) return enc;
            return {
                ...enc,
                submitted: true,
                grcChecked: true
            };
        }));
    };

    // Prior Auth Handlers
    const addAuthPacket = (packet: AuthPacket) => {
        setAuthPackets(prev => {
            const filtered = prev.filter(p => p.id !== packet.id);
            return [...filtered, packet];
        });
    };

    const updateCodingNotes = (encounterId: string, subjective: string, assessment: string) => {
        setCodingEncounters(prev => prev.map(enc => {
            if (enc.id !== encounterId) return enc;
            return { ...enc, subjective, assessment };
        }));
    };

    const updateAuthPacketStatus = (packetId: string, status: AuthPacket['status']) => {
        setAuthPackets(prev => prev.map(pkt => {
            if (pkt.id !== packetId) return pkt;
            return { ...pkt, status };
        }));

        if (packetId === request.id) {
            setRequest(prev => {
                let reqStatus: RequestStatus = prev.status;
                if (status === 'approved') reqStatus = 'approved';
                else if (status === 'submitted') reqStatus = 'pending_insurance';
                else if (status === 'pending_verification' || status === 'extracted' || status === 'masked') reqStatus = 'action_required_doctor';
                else if (status === 'denied') reqStatus = 'denied_initial';
                return { ...prev, status: reqStatus };
            });
        }
    };

    const resetDemo = () => {
        setRequest(JSON.parse(JSON.stringify(INITIAL_REQUEST)));
        setCodingEncounters(JSON.parse(JSON.stringify(INITIAL_CODING_ENCOUNTERS)));
        setAuthPackets(JSON.parse(JSON.stringify(INITIAL_AUTH_PACKETS)));
        setRxDispensed(false);
    };

    return (
        <AppContext.Provider value={{ 
            request, 
            updateStatus, 
            addDocument, 
            addNote, 
            codingEncounters,
            updateCodingCodeStatus,
            addCoderQuery,
            submitCodingClaim,
            updateCodingNotes,
            authPackets,
            addAuthPacket,
            updateAuthPacketStatus,
            rxDispensed,
            setRxDispensed,
            currentRole,
            setCurrentRole,
            resetDemo
        }}>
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
