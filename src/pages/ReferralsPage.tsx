import { useState } from 'react';
import { Share2, MapPin, Clock, Phone, X, CalendarDays, Check } from 'lucide-react';
import { useApp, type Referral } from '../context/AppContext';
import { cn } from '../lib/utils';

export function ReferralsPage() {
    const { referrals } = useApp();
    const [schedulingRef, setSchedulingRef] = useState<Referral | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<string>('');
    const [selectedDate, setSelectedDate] = useState<string>('2026-05-28');
    const [scheduledList, setScheduledList] = useState<Record<string, { date: string; time: string }>>({});

    const handleConfirmSchedule = () => {
        if (!schedulingRef || !selectedSlot) return;
        setScheduledList(prev => ({
            ...prev,
            [schedulingRef.id]: { date: selectedDate, time: selectedSlot }
        }));
        setSchedulingRef(null);
        setSelectedSlot('');
    };

    const slots = ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM"];

    return (
        <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight text-gradient-blue">Clinical Referrals</h1>
                <p className="text-slate-500 mt-1 font-medium">Review approved outpatient referrals, contact specialists, and schedule evaluations.</p>
            </div>

            {/* Referrals Grid */}
            <div className="grid gap-6">
                {referrals.map((ref) => {
                    const isScheduled = !!scheduledList[ref.id];
                    const scheduledData = scheduledList[ref.id];
                    const isApproved = ref.status === 'approved';

                    return (
                        <div 
                            key={ref.id} 
                            className={cn(
                                "glass-card-light rounded-2xl border p-6 transition-all duration-300 relative overflow-hidden group",
                                isScheduled ? "border-blue-200 bg-blue-50/20 shadow-sm" : 
                                isApproved ? "border-white/60 shadow-premium hover:border-blue-300 hover:shadow-glow-blue-light" :
                                "border-white/60 shadow-sm opacity-85"
                            )}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                                {/* Details column */}
                                <div className="md:col-span-8 space-y-4">
                                    <div className="flex gap-4">
                                        <div className={cn(
                                            "h-12 w-12 rounded-xl flex items-center justify-center shrink-0 border shadow-sm",
                                            isScheduled ? "bg-blue-50 text-blue-600 border-blue-100" :
                                            isApproved ? "bg-green-50 text-green-600 border-green-100" :
                                            "bg-orange-50 text-orange-600 border-orange-100"
                                        )}>
                                            <Share2 className="h-5.5 w-5.5" />
                                        </div>
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-bold text-slate-800 text-base">{ref.specialistName}</h3>
                                                <span className={cn(
                                                    "text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border tracking-wide",
                                                    isScheduled ? "bg-blue-50 text-blue-700 border-blue-200" :
                                                    isApproved ? "bg-green-50 text-green-700 border-green-200" :
                                                    "bg-orange-50 text-orange-700 border-orange-200"
                                                )}>
                                                    {isScheduled ? 'Appointment Booked' : ref.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 font-semibold mt-0.5">{ref.specialty} • Reason: {ref.reason}</p>
                                        </div>
                                    </div>

                                    {/* Action info / Schedule details */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-500 pt-2 border-t border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-slate-400" />
                                            <span>City Medical Specialists • Suite 400</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-slate-400" />
                                            <span>(555) 019-2831</span>
                                        </div>
                                    </div>

                                    {/* Mock Map Layout */}
                                    <div className="h-24 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 hover:border-slate-300 transition-all duration-300 relative">
                                        {/* A beautiful css map backdrop */}
                                        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] bg-slate-50/50 flex items-center justify-center">
                                            {/* Simulated Roads */}
                                            <div className="absolute w-full h-1 bg-slate-200/80 top-1/3" />
                                            <div className="absolute w-full h-1 bg-slate-200/80 top-2/3" />
                                            <div className="absolute h-full w-1 bg-slate-200/80 left-1/3" />
                                            <div className="absolute h-full w-1 bg-slate-200/80 left-2/3" />
                                            
                                            {/* Map Pins */}
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                                                <div className="h-7 w-7 rounded-full bg-blue-600/10 border-2 border-blue-600 flex items-center justify-center animate-pulse-glow shadow-md">
                                                    <MapPin className="h-4 w-4 text-blue-600" />
                                                </div>
                                                <span className="text-[8px] font-extrabold bg-white border border-slate-200 px-1 py-0.5 rounded shadow mt-1 text-slate-700">City Medical Center</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Booking Operations Column */}
                                <div className="md:col-span-4 flex flex-col justify-between items-stretch md:items-end border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                                    <div className="text-left md:text-right">
                                        <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">Referral Issued</p>
                                        <p className="text-xs font-bold text-slate-800 mt-0.5">{ref.date}</p>
                                    </div>

                                    <div className="mt-4 md:mt-0 w-full">
                                        {isScheduled ? (
                                            <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-100 flex items-start gap-2.5">
                                                <Check className="h-4.5 w-4.5 text-blue-600 shrink-0 mt-0.5" />
                                                <div className="text-xs">
                                                    <p className="font-bold text-blue-900">Scheduled Visit</p>
                                                    <p className="text-blue-700 mt-0.5 font-semibold">{scheduledData.date} at {scheduledData.time}</p>
                                                </div>
                                            </div>
                                        ) : isApproved ? (
                                            <button
                                                onClick={() => setSchedulingRef(ref)}
                                                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10 transition-all active:scale-[0.98]"
                                            >
                                                <CalendarDays className="h-4 w-4" />
                                                Book Appointment
                                            </button>
                                        ) : (
                                            <div className="p-3 bg-orange-50/80 rounded-xl border border-orange-100 flex items-start gap-2 text-xs font-semibold text-orange-800">
                                                <Clock className="h-4 w-4 shrink-0 text-orange-600 animate-pulse" />
                                                <span>Awaiting insurance approval before scheduling.</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Appointment Booking Modal */}
            {schedulingRef && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="glass-panel-light rounded-2xl max-w-md w-full shadow-2xl border border-white/80 p-6 space-y-6 animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">Schedule Specialist Visit</h3>
                                <p className="text-xs text-slate-500 mt-0.5">Booking with {schedulingRef.specialistName}</p>
                            </div>
                            <button 
                                onClick={() => setSchedulingRef(null)}
                                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Date Picker */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Select Appointment Date</label>
                            <input 
                                type="date" 
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 p-3 text-xs font-bold bg-white text-slate-800 focus:ring-blue-500 focus:border-blue-500 focus:outline-none" 
                            />
                        </div>

                        {/* Timeslot Selector */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Select Available Slot</label>
                            <div className="grid grid-cols-2 gap-2">
                                {slots.map((slot) => (
                                    <button
                                        key={slot}
                                        onClick={() => setSelectedSlot(slot)}
                                        className={cn(
                                            "p-3 rounded-xl text-xs font-bold border transition-all text-center",
                                            selectedSlot === slot 
                                                ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/15" 
                                                : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                                        )}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Bottom operations */}
                        <div className="flex gap-3 pt-2">
                            <button
                                onClick={() => setSchedulingRef(null)}
                                className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 bg-white"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmSchedule}
                                disabled={!selectedSlot}
                                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs shadow-lg shadow-blue-600/15 transition-all"
                            >
                                Confirm Appointment
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
