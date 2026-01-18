'use client';

import { useState } from 'react';
import EventCard from '../../components/EventCard';
import styles from './page.module.css';

const FILTER_CATEGORIES = ['All', 'Tech', 'Arts', 'Social', 'Career', 'Sports', 'Food'];

const MOCK_EVENTS = [
    { id: 1, title: 'AI Workshop: Generative Art', time: 'Today, 4:00 PM', location: 'Lab 304', effort: 'Medium', tags: ['Learning', 'Creative'], type: 'Tech' },
    { id: 2, title: 'Campus Jazz Night', time: 'Tomorrow, 7:00 PM', location: 'Amphitheater', effort: 'Low', tags: ['Fun', 'Music'], type: 'Music' },
    { id: 3, title: 'Startup Pitch Competition', time: 'Nov 12, 10:00 AM', location: 'Main Auditorium', effort: 'High', tags: ['Career', 'Networking'], type: 'Tech' },
    { id: 4, title: 'Yoga & Mindfulness', time: 'Wed, 8:00 AM', location: 'Gym Studio B', effort: 'Medium', tags: ['Health'], type: 'Sports' },
    { id: 5, title: 'Photography Walk', time: 'Sat, 10:00 AM', location: 'Main Gate', effort: 'Low', tags: ['Creative', 'Social'], type: 'Arts' },
    { id: 6, title: 'Debate Club Meetup', time: 'Fri, 5:00 PM', location: 'Room 202', effort: 'High', tags: ['Social', 'Intellectual'], type: 'Social' },
];

export default function ExplorePage() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredEvents = activeFilter === 'All'
        ? MOCK_EVENTS
        : MOCK_EVENTS.filter(e => e.type === activeFilter || e.tags.includes(activeFilter));

    return (
        <div className={styles.exploreContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Explore Campus</h1>
                <p className={styles.description}>Find events that match your vibe and schedule.</p>
            </header>

            <div className={styles.filters}>
                {FILTER_CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={styles.filterBtn}
                        data-active={activeFilter === cat}
                        onClick={() => setActiveFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className={styles.grid}>
                {filteredEvents.map((event: any) => (
                    <EventCard
                        key={event.id}
                        title={event.title}
                        time={event.time}
                        location={event.location}
                        effort={event.effort}
                        tags={event.tags}
                        type={event.type}
                    />
                ))}
            </div>
        </div>
    );
}
