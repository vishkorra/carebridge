import { cn } from '../lib/utils';
import { type RequestStatus } from '../context/AppContext';

const statusConfig: Record<RequestStatus, { label: string; color: string; dot: string }> = {
    denied_initial: {
        label: 'Denied — Action Required',
        color: 'bg-red-500/10 text-red-400 border-red-500/20 shadow-sm',
        dot: 'bg-red-500 animate-pulse'
    },
    action_required_doctor: {
        label: 'Awaiting Provider',
        color: 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-sm',
        dot: 'bg-amber-500 animate-pulse'
    },
    pending_insurance: {
        label: 'Under Payer Review',
        color: 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-sm',
        dot: 'bg-blue-500 animate-pulse'
    },
    approved: {
        label: 'Approved',
        color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-sm',
        dot: 'bg-emerald-500'
    },
};

export function StatusBadge({ status, role }: { status: RequestStatus; role?: string }) {
    const config = statusConfig[status];
    let label = config.label;

    if (role === 'insurance' && status === 'action_required_doctor') {
        label = 'Returned to Provider';
    }

    return (
        <span className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold border uppercase tracking-wider",
            config.color
        )}>
            <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", config.dot)} />
            {label}
        </span>
    );
}
