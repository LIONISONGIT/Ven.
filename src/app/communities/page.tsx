'use client';

import Link from 'next/link';
import { Users, Music, Code, PenTool, Activity } from 'lucide-react';
import styles from './page.module.css';

const COMMUNITIES = [
    { id: 'tech', name: 'Tech & AI', icon: Code, color: '#6C5CE7', members: 1200 },
    { id: 'arts', name: 'Arts & Theatre', icon: PenTool, color: '#FD79A8', members: 850 },
    { id: 'music', name: 'Music Society', icon: Music, color: '#00CEC9', members: 940 },
    { id: 'sports', name: 'Sports & Fitness', icon: Activity, color: '#0984e3', members: 1500 },
    { id: 'debate', name: 'Debate Club', icon: Users, color: '#e17055', members: 300 },
];

export default function CommunitiesPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Communities</h1>
                <p className={styles.subtitle}>Find your tribe. Join communities that match your interests.</p>
            </header>

            <div className={styles.grid}>
                {COMMUNITIES.map((community) => {
                    const Icon = community.icon;
                    return (
                        <Link key={community.id} href={`/communities/${community.id}`} className={styles.card}>
                            <div className={styles.iconWrapper} style={{ backgroundColor: `${community.color}20`, color: community.color }}>
                                <Icon size={32} />
                            </div>
                            <h2 className={styles.cardTitle}>{community.name}</h2>
                            <span className={styles.memberCount}>{community.members} Members</span>
                            <div className={styles.joinBtn}>View Community</div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
