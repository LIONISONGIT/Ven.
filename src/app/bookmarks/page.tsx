'use client';

import EventCard from '../../components/EventCard';
import { Bookmark } from 'lucide-react';

// Mock data for Bookmarks - in a real app this would come from local storage or context/backend
const BOOKMARKED_EVENTS = [
    { id: 1, title: 'AI Workshop: Generative Art', time: 'Today, 4:00 PM', location: 'Lab 304', effort: 'Medium' as const, tags: ['Learning', 'Creative'], type: 'Tech' },
    { id: 3, title: 'Startup Pitch Competition', time: 'Nov 12, 10:00 AM', location: 'Main Auditorium', effort: 'High' as const, tags: ['Career', 'Networking'], type: 'Tech' },
];

export default function BookmarksPage() {
    return (
        <div style={{ paddingTop: 'calc(var(--navbar-height) + 2rem)', maxWidth: 'var(--max-width)', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem', minHeight: '100vh' }}>
            <header style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(108, 92, 231, 0.1)', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                    <Bookmark size={32} />
                </div>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.25rem', color: 'var(--foreground)' }}>Interested Events</h1>
                    <p style={{ color: 'var(--gray-400)' }}>Your saved events. Soft commit to them anytime.</p>
                </div>
            </header>

            {BOOKMARKED_EVENTS.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {BOOKMARKED_EVENTS.map(event => (
                        <EventCard
                            key={event.id}
                            {...event}
                        />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray-400)' }}>
                    <p>No interested events yet. Go explore!</p>
                </div>
            )}
        </div>
    );
}
