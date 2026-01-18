'use client';

import EventCard from '../../components/EventCard';
import { MapPin, Building, GraduationCap } from 'lucide-react';

const CAMPUS_EVENTS = [
    { id: 1, title: 'Annual Club Fest', time: 'Mon, 10:00 AM', location: 'Main Quad', effort: 'Low' as const, tags: ['Fun', 'Social'], type: 'Social' },
    { id: 2, title: 'CS Department Seminar', time: 'Tue, 2:00 PM', location: 'Lecture Hall A', effort: 'Medium' as const, tags: ['Academic', 'Tech'], type: 'Tech' },
    { id: 3, title: 'Exam Prep Workshop', time: 'Wed, 5:00 PM', location: 'Library 3rd Floor', effort: 'High' as const, tags: ['Study', 'Academic'], type: 'Academic' },
    { id: 4, title: 'Varsity Soccer Match', time: 'Fri, 6:00 PM', location: 'Sports Complex', effort: 'Low' as const, tags: ['Sports', 'Spirit'], type: 'Sports' },
];

export default function CampusPage() {
    return (
        <div style={{ paddingTop: 'calc(var(--navbar-height) + 2rem)', maxWidth: 'var(--max-width)', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem', minHeight: '100vh' }}>
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--foreground)' }}>Campus Pulse 🎓</h1>
                <p style={{ color: 'var(--gray-400)', fontSize: '1.1rem' }}>Everything happening right here, right now.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {CAMPUS_EVENTS.map(event => (
                    <EventCard
                        key={event.id}
                        {...event}
                    />
                ))}
            </div>
        </div>
    );
}
