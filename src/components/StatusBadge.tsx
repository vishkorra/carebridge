import React from 'react';
import { cn } from '../lib/utils';
import { type RequestStatus } from '../context/AppContext';

const statusConfig: Record<RequestStatus, { label: string; color: string }> = {
    denied_initial: { label: 'Denied - Action Required', color: 'bg-red-100 text-red-800 border-red-200' },
    action_required_doctor: { label: 'Waiting for Doctor', color: 'bg-orange-100 text-orange-800 border-orange-200' },
    pending_insurance: { label: 'Under Review by Insurance', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    approved: { label: 'Approved', color: 'bg-green-100 text-green-800 border-green-200' },
};

export function StatusBadge({ status }: { status: RequestStatus }) {
    const config = statusConfig[status];
    return (
        <span className={cn("px-3 py-1 rounded-full text-xs font-medium border", config.color)}>
            {config.label}
        </span>
    );
}
