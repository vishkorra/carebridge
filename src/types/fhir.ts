// Simplified HL7 FHIR R4 Data Models
// These represent the "Standard" language of healthcare data.

export interface FHIRPatient {
    resourceType: 'Patient';
    id: string;
    name: [{
        use: 'official' | 'nickname';
        family: string;
        given: string[];
    }];
    gender: 'male' | 'female' | 'other' | 'unknown';
    birthDate: string; // YYYY-MM-DD
    address?: [{
        line: string[];
        city: string;
        state: string;
        postalCode: string;
    }];
}

export interface FHIRCondition {
    resourceType: 'Condition';
    id: string;
    clinicalStatus: 'active' | 'recurrence' | 'relapse' | 'inactive' | 'remission' | 'resolved';
    code: {
        coding: [{
            system: string; // e.g., "http://hl7.org/fhir/sid/icd-10"
            code: string;   // e.g., "I10"
            display: string; // e.g., "Essential (primary) hypertension"
        }];
    };
    subject: {
        reference: string; // e.g., "Patient/123"
    };
}

export interface FHIREncounter {
    resourceType: 'Encounter';
    id: string;
    status: 'planned' | 'arrived' | 'triaged' | 'in-progress' | 'onleave' | 'finished' | 'cancelled';
    class: {
        code: 'AMB' | 'IMP' | 'EMER'; // Ambulatory, Inpatient, Emergency
        display: string;
    };
    subject: {
        reference: string;
    };
    period?: {
        start: string;
        end?: string;
    };
}

export interface FHIRCoverage {
    resourceType: 'Coverage';
    id: string;
    status: 'active' | 'cancelled' | 'draft' | 'entered-in-error';
    subscriberId: string;
    beneficiary: {
        reference: string;
    };
    payor: [{
        reference: string;
        display: string; // e.g., "Blue Cross Blue Shield"
    }];
}
