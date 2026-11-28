'use client';

/**
 * Hospital Management System - Doctor Schedule Admin Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 *
 * Weekly hours and days off are saved in this browser until a backend is connected.
 */

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { downloadFile, toTitleCase } from '@/lib/utils';
import { toLocalDateString } from '@/lib/booking-store';
import { ADMIN_DOCTORS } from '@/lib/admin-data';

interface DaySchedule {
  day: string;
  start: string;
  end: string;
  available: boolean;
}

type ScheduleState = Record<string, { week: DaySchedule[]; daysOff: string[] }>;

const DEFAULT_WEEK: DaySchedule[] = [
  { day: 'Mon', start: '09:00', end: '17:00', available: true },
  { day: 'Tue', start: '09:00', end: '17:00', available: true },
  { day: 'Wed', start: '09:00', end: '17:00', available: true },
  { day: 'Thu', start: '09:00', end: '17:00', available: true },
  { day: 'Fri', start: '09:00', end: '17:00', available: true },
  { day: 'Sat', start: '09:00', end: '13:00', available: false },
];

const KEY = 'medisys-schedule-v1';

const defaults = (): ScheduleState =>
  Object.fromEntries(ADMIN_DOCTORS.map((d) => [d.id, { week: DEFAULT_WEEK.map((x) => ({ ...x })), daysOff: [] }]));

const slotCount = (d: DaySchedule) => {
  if (!d.available) return 0;
  const [sh, sm] = d.start.split(':').map(Number);
  const [eh, em] = d.end.split(':').map(Number);
  return Math.max(0, Math.floor((eh * 60 + em - (sh * 60 + sm)) / 30));
};

export default function SchedulePage() {
  const [schedule, setSchedule] = useState<ScheduleState>(defaults);
  const [dayOffInput, setDayOffInput] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setSchedule({ ...defaults(), ...JSON.parse(raw) });
    } catch {
      /* ignore broken saved data */
    }
  }, []);

  const persist = (next: ScheduleState) => {
    setSchedule(next);
    window.localStorage.setItem(KEY, JSON.stringify(next));
    setSaved(true);
  };

  const updateDay = (doctorId: string, idx: number, patch: Partial<DaySchedule>) => {
    const week = schedule[doctorId].week.map((d, i) => (i === idx ? { ...d, ...patch } : d));
    persist({ ...schedule, [doctorId]: { ...schedule[doctorId], week } });
  };

  const addDayOff = (doctorId: string) => {
    const date = dayOffInput[doctorId];
    if (!date || schedule[doctorId].daysOff.includes(date)) return;
    const daysOff = [...schedule[doctorId].daysOff, date].sort();
    persist({ ...schedule, [doctorId]: { ...schedule[doctorId], daysOff } });
    setDayOffInput((s) => ({ ...s, [doctorId]: '' }));
  };

  const removeDayOff = (doctorId: string, date: string) => {
    const daysOff = schedule[doctorId].daysOff.filter((d) => d !== date);
    persist({ ...schedule, [doctorId]: { ...schedule[doctorId], daysOff } });
  };

  const exportCsv = (doctorId: string, name: string) => {
    const rows = [['Doctor', 'Day', 'Start', 'End', 'Available', '30-min slots']];
    schedule[doctorId].week.forEach((d) => rows.push([name, d.day, d.start, d.end, d.available ? 'Yes' : 'No', String(slotCount(d))]));
    schedule[doctorId].daysOff.forEach((d) => rows.push([name, `Day off ${d}`, '', '', 'No', '0']));
    downloadFile(rows.map((r) => r.join(',')).join('\n'), `${doctorId}-schedule.csv`, 'text/csv');
  };

  const totalSlots = ADMIN_DOCTORS.reduce((sum, d) => sum + (schedule[d.id]?.week.reduce((s, x) => s + slotCount(x), 0) || 0), 0);
  const openDays = ADMIN_DOCTORS.reduce((sum, d) => sum + (schedule[d.id]?.week.filter((x) => x.available).length || 0), 0);
  const possibleDays = ADMIN_DOCTORS.length * DEFAULT_WEEK.length;
  const today = toLocalDateString(new Date());

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Doctor Schedule</h1>
        <p className="text-neutral-600">
          Manage weekly hours and days off. {saved ? 'Changes saved in this browser.' : 'Changes are saved in this browser.'}
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">{Math.round((openDays / possibleDays) * 100)}%</div>
            <p className="text-sm text-neutral-500">Weekly day coverage</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">{totalSlots}</div>
            <p className="text-sm text-neutral-500">30-min slots per week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">
              {ADMIN_DOCTORS.reduce((s, d) => s + (schedule[d.id]?.daysOff.filter((x) => x >= today).length || 0), 0)}
            </div>
            <p className="text-sm text-neutral-500">Upcoming days off</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {ADMIN_DOCTORS.map((doctor) => {
          const s = schedule[doctor.id];
          if (!s) return null;
          return (
            <Card key={doctor.id}>
              <CardHeader>
                <CardTitle as="h2" className="text-base">{doctor.name}</CardTitle>
                <CardDescription>{toTitleCase(doctor.specialty)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] text-sm">
                      <thead>
                        <tr className="border-b border-neutral-200">
                          <th scope="col" className="text-left px-3 py-2 font-medium text-neutral-600">Day</th>
                          <th scope="col" className="text-left px-3 py-2 font-medium text-neutral-600">Hours</th>
                          <th scope="col" className="text-left px-3 py-2 font-medium text-neutral-600">Status</th>
                          <th scope="col" className="text-left px-3 py-2 font-medium text-neutral-600">Slots</th>
                          <th scope="col" className="text-center px-3 py-2 font-medium text-neutral-600">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {s.week.map((d, i) => (
                          <tr key={d.day} className="border-b border-neutral-100 last:border-0">
                            <td className="px-3 py-2 font-medium">{d.day}</td>
                            <td className="px-3 py-2">
                              <div className="flex items-center gap-1">
                                <input
                                  type="time"
                                  aria-label={`${doctor.name} ${d.day} start`}
                                  value={d.start}
                                  disabled={!d.available}
                                  onChange={(e) => e.target.value < d.end && updateDay(doctor.id, i, { start: e.target.value })}
                                  className="rounded border border-neutral-300 px-1 py-0.5 disabled:opacity-50"
                                />
                                <span aria-hidden="true">–</span>
                                <input
                                  type="time"
                                  aria-label={`${doctor.name} ${d.day} end`}
                                  value={d.end}
                                  disabled={!d.available}
                                  onChange={(e) => e.target.value > d.start && updateDay(doctor.id, i, { end: e.target.value })}
                                  className="rounded border border-neutral-300 px-1 py-0.5 disabled:opacity-50"
                                />
                              </div>
                            </td>
                            <td className="px-3 py-2">
                              <Badge variant={d.available ? 'success' : 'warning'}>{d.available ? 'Available' : 'Off'}</Badge>
                            </td>
                            <td className="px-3 py-2 text-neutral-500">{slotCount(d)}</td>
                            <td className="px-3 py-2 text-center">
                              <Button variant="ghost" size="sm" onClick={() => updateDay(doctor.id, i, { available: !d.available })}>
                                {d.available ? 'Mark off' : 'Mark available'}
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-wrap items-end gap-2 pt-2">
                    <div className="flex flex-col gap-1">
                      <label htmlFor={`dayoff-${doctor.id}`} className="text-xs font-medium text-neutral-600">Block a day off</label>
                      <Input
                        id={`dayoff-${doctor.id}`}
                        type="date"
                        min={today}
                        value={dayOffInput[doctor.id] || ''}
                        onChange={(e) => setDayOffInput((x) => ({ ...x, [doctor.id]: e.target.value }))}
                      />
                    </div>
                    <Button variant="outline" size="sm" onClick={() => addDayOff(doctor.id)} disabled={!dayOffInput[doctor.id]}>
                      Block day off
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => exportCsv(doctor.id, doctor.name)}>
                      Export CSV
                    </Button>
                  </div>
                  {s.daysOff.length > 0 && (
                    <ul className="flex flex-wrap gap-2" aria-label={`${doctor.name} days off`}>
                      {s.daysOff.map((d) => (
                        <li key={d} className="flex items-center gap-1 rounded bg-neutral-100 px-2 py-1 text-xs">
                          {d}
                          <button type="button" aria-label={`Remove day off ${d}`} onClick={() => removeDayOff(doctor.id, d)} className="ml-1 text-neutral-500 hover:text-error-600">
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
