
import React from 'react';
import { Share2, Calendar, MapPin, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export function ReferralsPage() {
    const { referrals } = useApp();

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">My Referrals</h1>
                <p className="text-gray-500">Track your specialist appointments and authorizations.</p>
            </div>

            <div className="grid gap-4">
                {referrals.map((ref) => (
                    <div key={ref.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
                        <div className="flex gap-4">
                            <div className={cn(
                                "h-12 w-12 rounded-full flex items-center justify-center",
                                ref.status === 'approved' ? "bg-green-100 text-green-600" :
                                    ref.status === 'pending' ? "bg-orange-100 text-orange-600" :
                                        "bg-gray-100 text-gray-600"
                            )}>
                                <Share2 className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">{ref.specialistName}</h3>
                                <p className="text-sm text-gray-500">{ref.specialty} • {ref.reason}</p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        {ref.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        City Medical Center
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1",
                                ref.status === 'approved' ? "bg-green-100 text-green-700 border-green-200" :
                                    ref.status === 'pending' ? "bg-orange-100 text-orange-700 border-orange-200" :
                                        "bg-gray-100 text-gray-700 border-gray-200"
                            )}>
                                {ref.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                                {ref.status === 'pending' && <Clock className="h-3 w-3" />}
                                {ref.status.charAt(0).toUpperCase() + ref.status.slice(1)}
                            </span>
                            {ref.status === 'approved' && (
                                <button className="block mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium">
                                    Schedule Appointment
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

