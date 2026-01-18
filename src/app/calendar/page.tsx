'use client';

import { useState } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isSameDay, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight, AlertCircle, Plus } from 'lucide-react';
import styles from './page.module.css';
import SmartAddModal from '../../components/SmartAddModal';

// Mock Data
const EVENTS = [
    { id: 1, title: 'AI Workshop', date: new Date(), effort: 'Medium', start: '10:00', end: '12:00' },
    { id: 2, title: 'Team Meeting', date: new Date(), effort: 'High', start: '11:00', end: '12:30' }, // Clash with AI Workshop
    { id: 3, title: 'Jazz Night', date: addDays(new Date(), 2), effort: 'Low', start: '19:00', end: '21:00' },
    { id: 4, title: 'Hackathon', date: addDays(new Date(), 5), effort: 'High', start: '09:00', end: '18:00' },
];

export default function CalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [view, setView] = useState<'Month' | 'Week' | 'Day'>('Month');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Month View Logic
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const getEventsForDay = (date: Date) => {
        return EVENTS.filter(event => isSameDay(event.date, date));
    };

    const hasClash = (dayEvents: any[]) => {
        // Simple clash detection: if more than 1 event in a day, flag it (simplification for UI demo)
        // In real app, check time overlap.
        if (dayEvents.length < 2) return false;
        // Check overlap logic here... assuming clash for demo if > 1 event starts same time or just multiple events
        return true;
    };

    return (
        <div className={styles.calendarContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>My Schedule</h1>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
                        <Plus size={18} /> Add Event
                    </button>

                    <div className={styles.viewSwitcher}>
                        {(['Month', 'Week', 'Day'] as const).map((v) => (
                            <button
                                key={v}
                                className={styles.viewBtn}
                                data-active={view === v}
                                onClick={() => setView(v)}
                            >
                                {v}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><ChevronLeft size={20} /></button>
                        <span style={{ fontSize: '1.2rem', fontWeight: 600, minWidth: '120px', textAlign: 'center' }}>{format(currentDate, 'MMM yyyy')}</span>
                        <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><ChevronRight size={20} /></button>
                    </div>
                </div>
            </header>

            {view === 'Month' && (
                <div className={styles.calendarGrid}>
                    {weekDays.map(day => (
                        <div key={day} className={styles.dayHeader}>{day}</div>
                    ))}

                    {calendarDays.map((day: Date, idx: number) => {
                        const dayEvents = getEventsForDay(day);
                        const isClash = hasClash(dayEvents);

                        return (
                            <div
                                key={idx}
                                className={styles.dayCell}
                                data-today={isSameDay(day, new Date())}
                                style={{ opacity: isSameMonth(day, monthStart) ? 1 : 0.4 }}
                            >
                                <span className={styles.dayNumber}>{format(day, 'd')}</span>

                                {isClash && <div className={styles.clashWarning} title="Potential Conflict Detected!" />}

                                {dayEvents.map(event => (
                                    <div
                                        key={event.id}
                                        className={`${styles.eventItem} ${event.effort === 'Low' ? styles.eventLow :
                                            event.effort === 'Medium' ? styles.eventMedium : styles.eventHigh
                                            }`}
                                    >
                                        {event.title}
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            )}

            <SmartAddModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
        </div>
    );
}
