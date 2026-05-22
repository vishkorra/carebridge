import type { EHRConnector } from '../connectors/EHRConnector';
import type { FHIRPatient, FHIRCondition, FHIREncounter, FHIRCoverage } from '../types/fhir';

export class MockEHRService implements EHRConnector {
    getEHRName(): string {
        return "LegacyHealth v4.2";
    }

    async getPatient(id: string): Promise<FHIRPatient | null> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        if (id === 'P-101') {
            return {
                resourceType: 'Patient',
                id: 'P-101',
                name: [{
                    use: 'official',
                    family: 'Connor',
                    given: ['Sarah', 'J']
                }],
                gender: 'female',
                birthDate: '1984-05-12',
                address: [{
                    line: ['123 Tech Blvd'],
                    city: 'Los Angeles',
                    state: 'CA',
                    postalCode: '90001'
                }]
            };
        }
        return null;
    }

    async getActiveConditions(patientId: string): Promise<FHIRCondition[]> {
        return [
            {
                resourceType: 'Condition',
                id: 'C-1',
                clinicalStatus: 'active',
                code: {
                    coding: [{
                        system: 'http://hl7.org/fhir/sid/icd-10',
                        code: 'I10',
                        display: 'Essential (primary) hypertension'
                    }]
                },
                subject: { reference: `Patient/${patientId}` }
            },
            {
                resourceType: 'Condition',
                id: 'C-2',
                clinicalStatus: 'active',
                code: {
                    coding: [{
                        system: 'http://hl7.org/fhir/sid/icd-10',
                        code: 'E11.9',
                        display: 'Type 2 diabetes mellitus without complications'
                    }]
                },
                subject: { reference: `Patient/${patientId}` }
            }
        ];
    }

    async getRecentEncounters(patientId: string): Promise<FHIREncounter[]> {
        return [
            {
                resourceType: 'Encounter',
                id: 'E-2024-001',
                status: 'finished',
                class: { code: 'AMB', display: 'Ambulatory' },
                subject: { reference: `Patient/${patientId}` },
                period: { start: '2024-11-20' }
            }
        ];
    }

    async getCoverage(patientId: string): Promise<FHIRCoverage | null> {
        return {
            resourceType: 'Coverage',
            id: 'COV-123',
            status: 'active',
            subscriberId: 'SUB-998877',
            beneficiary: { reference: `Patient/${patientId}` },
            payor: [{ reference: 'ORG-1', display: 'Blue Cross Blue Shield' }]
        };
    }

    async writeNote(patientId: string, content: string): Promise<boolean> {
        console.log(`[MockEHR] Writing note for ${patientId}: ${content}`);
        return true;
    }
}
