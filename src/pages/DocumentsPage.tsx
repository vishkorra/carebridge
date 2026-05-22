import React from 'react';
import { DocumentVault } from '../components/DocumentVault';

export function DocumentsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">My Documents</h1>
                <p className="text-gray-500">Securely store and share your medical records.</p>
            </div>

            <DocumentVault readOnly={false} />
        </div>
    );
}
