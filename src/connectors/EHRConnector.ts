import type { FHIRPatient, FHIRCondition, FHIREncounter, FHIRCoverage } from '../types/fhir';

// The "Universal Adapter"
// We write our app against THIS interface, not the specific EHR's API.
export interface EHRConnector {
    // Metadata
    getEHRName(): string; // e.g., "Epic", "Athena", "MockEHR"

    // Core Data Access
    getPatient(id: string): Promise<FHIRPatient | null>;

    // Clinical Data
    getActiveConditions(patientId: string): Promise<FHIRCondition[]>;
    getRecentEncounters(patientId: string): Promise<FHIREncounter[]>;

    // Insurance Data
    getCoverage(patientId: string): Promise<FHIRCoverage | null>;

    // Write Actions (The "Magic")
    // In a real app, this might write a note back to the chart
    writeNote(patientId: string, content: string): Promise<boolean>;
}
