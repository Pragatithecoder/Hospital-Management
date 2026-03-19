import React, { useState, useEffect } from 'react';
import { useAuth } from '../authContext';
import { Calendar, Clock, User, CheckCircle2 } from 'lucide-react';

interface Appointment {
  id: number;
  doctorName: string;
  patientName?: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
}

export const MyAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const { token, user } = useAuth();

  useEffect(() => {
    fetch('/api/appointments', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setAppointments(data));
  }, [token]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {user?.role === 'Admin' ? 'All Appointments' : 'My Appointments'}
        </h1>
        <p className="text-slate-500 mt-2">Track your upcoming and past medical visits.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Doctor</th>
              {user?.role === 'Admin' && (
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient</th>
              )}
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={user?.role === 'Admin' ? 5 : 4} className="px-6 py-12 text-center text-slate-400">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map(appt => (
                <tr key={appt.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 p-2 rounded-lg">
                        <User className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="font-medium text-slate-900">{appt.doctorName}</span>
                    </div>
                  </td>
                  {user?.role === 'Admin' && (
                    <td className="px-6 py-4 text-slate-600">{appt.patientName}</td>
                  )}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      {appt.appointmentDate}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4" />
                      {appt.appointmentTime}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      <CheckCircle2 className="w-3 h-3" />
                      {appt.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
