import React from 'react';
import { CheckSquare } from 'lucide-react';

export function EligibilityPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Eligibility Check</h1>
                <p className="text-gray-500">Verify insurance coverage and benefits in real-time.</p>
            </div>
            <div className="p-12 text-center bg-white rounded-xl border border-gray-200 border-dashed">
                <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckSquare className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Ready to Verify</h3>
                <p className="text-gray-500 mt-1">Enter patient details to check coverage status.</p>
            </div>
        </div>
    );
}
