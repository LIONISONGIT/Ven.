'use client';

import { useState } from 'react';
import { Calendar, MapPin, Bookmark, Heart, Clock, CheckCircle } from 'lucide-react';
import styles from './EventCard.module.css';

interface EventCardProps {
    title: string;
    time: string;
    location: string;
    duration?: string;
    effort: 'Low' | 'Medium' | 'High';
    tags?: string[];
    type?: string; // e.g., 'Music', 'Tech'
}

export default function EventCard({ title, time, location, duration, effort, tags = [], type }: EventCardProps) {
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const getEffortClass = () => {
        switch (effort) {
            case 'Low': return styles.effortLow;
            case 'Medium': return styles.effortMedium;
            case 'High': return styles.effortHigh;
            default: return styles.effortLow;
        }
    };

    const handleBookmark = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsBookmarked(!isBookmarked);
        // Logic to save to local storage or backend would go here
        if (!isBookmarked) {
            // Show "Saved for later" feedback
            // alert("Saved to 'Interested' list!"); // Removing alert for cleaner UX, ideally use a toast
        }
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <span className={`${styles.effortBadge} ${getEffortClass()}`}>
                    {effort} Effort
                </span>
                {/* Type Icon or Emoji if passed */}
                {type && <span style={{ fontSize: '1.2rem' }}>{type === 'Tech' ? '💻' : type === 'Music' ? '🎵' : '✨'}</span>}
            </div>

            <div>
                <h3 className={styles.title}>{title}</h3>
            </div>

            <div className={styles.meta}>
                <div className={styles.metaRow}>
                    <Calendar size={14} />
                    <span>{time}</span>
                </div>
                {duration && (
                    <div className={styles.metaRow}>
                        <Clock size={14} />
                        <span>{duration}</span>
                    </div>
                )}
                <div className={styles.metaRow}>
                    <MapPin size={14} />
                    <span>{location}</span>
                </div>
            </div>

            <div className={styles.footer}>
                <div className={styles.tags}>
                    {tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className={styles.tag}>{tag}</span>
                    ))}
                    {tags.length > 2 && <span className={styles.tag}>+{tags.length - 2}</span>}
                </div>
                <div className={styles.actions}>
                    <button
                        className={styles.actionBtn}
                        aria-label={isBookmarked ? "Remove from Interested" : "Mark as Interested"}
                        data-active={isBookmarked}
                        onClick={handleBookmark}
                        title={isBookmarked ? "Saved to Interested" : "Save for Later"}
                    >
                        {isBookmarked ? <CheckCircle size={18} /> : <Bookmark size={18} />}
                    </button>
                    <button
                        className={styles.actionBtn}
                        aria-label="Like"
                        data-active={isLiked}
                        onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
                    >
                        <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                </div>
            </div>
        </div>
    );
}
