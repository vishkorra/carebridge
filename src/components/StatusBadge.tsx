import { cn } from '../lib/utils';
import { type RequestStatus } from '../context/AppContext';

const statusConfig: Record<RequestStatus, { label: string; color: string; dot: string }> = {
    denied_initial: {
        label: 'Denied — Action Required',
        color: 'bg-red-50 text-red-700 border-red-200/80 shadow-sm',
        dot: 'bg-red-500 animate-pulse'
    },
    action_required_doctor: {
        label: 'Awaiting Provider',
        color: 'bg-amber-50 text-amber-800 border-amber-200/80 shadow-sm',
        dot: 'bg-amber-500 animate-pulse'
    },
    pending_insurance: {
        label: 'Under Payer Review',
        color: 'bg-blue-50 text-blue-700 border-blue-200/80 shadow-sm',
        dot: 'bg-blue-500 animate-pulse'
    },
    approved: {
        label: 'Approved',
        color: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 shadow-sm',
        dot: 'bg-emerald-500'
    },
};

export function StatusBadge({ status }: { status: RequestStatus }) {
    const config = statusConfig[status];
    return (
        <span className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold border uppercase tracking-wider",
            config.color
        )}>
            <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", config.dot)} />
            {config.label}
        </span>
    );
}
