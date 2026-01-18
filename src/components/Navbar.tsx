'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Calendar, Compass, Grid, Home, Bookmark, User, Sparkles } from 'lucide-react';
import styles from './Navbar.module.css';
import notifStyles from './Notifications.module.css';
import SmartAddModal from './SmartAddModal';

const NOTIFICATIONS = [
    { id: 1, text: "🎉 Club Fest starts in 1 hour!", time: "Now", unread: true },
    { id: 2, text: "📅 'AI Workshop' added to your calendar.", time: "2h ago", unread: true },
    { id: 3, text: "💡 New event matching your interests: Robotics Expo", time: "5h ago", unread: false },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isSmartAddOpen, setIsSmartAddOpen] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close notifications when clicking outside (simple version)
    useEffect(() => {
        const handleClick = () => setShowNotifications(false);
        if (showNotifications) window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, [showNotifications]);

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Explore', href: '/explore', icon: Compass },
        { name: 'Campus', href: '/campus', icon: Grid },
        { name: 'Calendar', href: '/calendar', icon: Calendar },
        { name: 'Bookmarks', href: '/bookmarks', icon: Bookmark },
    ];

    return (
        <>
            <nav className={styles.navbar} data-scrolled={scrolled}>
                <div className={styles.inner}>
                    <Link href="/" className={styles.logo}>
                        Ven.
                    </Link>

                    <div className={styles.navLinks}>
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`${styles.link} ${pathname === item.href ? styles.active : ''}`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    <div className={styles.actions} style={{ position: 'relative' }}>
                        <button
                            className={styles.scanBtn}
                            onClick={() => setIsSmartAddOpen(true)}
                            title="AI Event Scan"
                        >
                            <Sparkles size={16} /> <span>AI Scan</span>
                        </button>
                        <button
                            className={styles.iconBtn}
                            aria-label="Notifications"
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowNotifications(!showNotifications);
                            }}
                        >
                            <Bell size={20} />
                            <span style={{ position: 'absolute', top: 5, right: 5, width: 8, height: 8, background: '#ff7675', borderRadius: '50%' }} />
                        </button>

                        {showNotifications && (
                            <div className={notifStyles.popover} onClick={(e) => e.stopPropagation()}>
                                <div className={notifStyles.header}>Notifications</div>
                                <div className={notifStyles.list}>
                                    {NOTIFICATIONS.map(n => (
                                        <div key={n.id} className={`${notifStyles.item} ${n.unread ? notifStyles.unread : ''}`}>
                                            <div className={notifStyles.itemIcon}>✨</div>
                                            <div className={notifStyles.content}>
                                                <p className={notifStyles.message}>{n.text}</p>
                                                <span className={notifStyles.time}>{n.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className={styles.profile}>
                            {/* Placeholder for profile image */}
                            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #6C5CE7, #00CEC9)' }} />
                        </div>
                    </div>
                </div>
            </nav>
            <SmartAddModal isOpen={isSmartAddOpen} onClose={() => setIsSmartAddOpen(false)} />
        </>
    );
}
