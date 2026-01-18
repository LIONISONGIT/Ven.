import Link from 'next/link';
import styles from './page.module.css';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { headers } from 'next/headers';

// Placeholder Event Card Component (Local for now)
const EventCard = ({ title, time, location, effort }: { title: string, time: string, location: string, effort: 'Low' | 'High' }) => (
  <div className="glass-panel tilt-card" style={{ padding: '1.5rem', cursor: 'pointer' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)', background: '#f3f0ff', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
        {effort} Effort
      </span>
      <span style={{ fontSize: '1.2rem' }}>🎨</span>
    </div>
    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>{title}</h3>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
      <Calendar size={14} />
      <span>{time}</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-400)', fontSize: '0.9rem' }}>
      <MapPin size={14} />
      <span>{location}</span>
    </div>
  </div>
);

export default function Home() {
  return (
    <div className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>✨ The Future of Campus Life</div>
          <h1 className={styles.title}>
            Discover <br />
            <span className={styles.textScrollContainer}>
              <div className={styles.textScrollWrapper}>
                <span className={styles.scrollWord}>Events.</span>
                <span className={styles.scrollWord}>People.</span>
                <span className={styles.scrollWord}>Vibes.</span>
                <span className={styles.scrollWord}>Events.</span> {/* Duplicate for seamless loop effect if simple CSS */}
              </div>
            </span>
          </h1>
          <p className={styles.subtitle}>
            Ven helps you find the coolest campus events, avoid clashes, and know exactly what you're signing up for before you go.
          </p>
          <div className={styles.heroActions}>
            <Link href="/explore" className="btn btn-primary">
              Explore Events <ArrowRight size={18} />
            </Link>
            <Link href="/calendar" className="btn btn-secondary">
              My Calendar
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual}>
          {/* Abstract Doodle Representations */}
          <div className={styles.doodle} style={{ top: '20%', left: '10%', fontSize: '3rem', animationDelay: '0s' }}>🎸</div>
          <div className={styles.doodle} style={{ top: '60%', right: '15%', fontSize: '4rem', animationDelay: '1s' }}>🎭</div>
          <div className={styles.doodle} style={{ top: '15%', right: '20%', fontSize: '2.5rem', animationDelay: '2s' }}>🚀</div>

          {/* Card Mockup in Hero */}
          <div className="glass-panel" style={{ width: '280px', padding: '1.5rem', transform: 'rotate(-5deg)', background: 'white' }}>
            <div style={{ height: '8px', width: '40%', background: 'var(--gray-200)', borderRadius: '4px', marginBottom: '1rem' }} />
            <div style={{ height: '20px', width: '80%', background: 'var(--gray-800)', borderRadius: '4px', marginBottom: '0.5rem' }} />
            <div style={{ height: '20px', width: '60%', background: 'var(--gray-800)', borderRadius: '4px', marginBottom: '1.5rem' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ height: '30px', width: '30px', borderRadius: '50%', background: '#ff7675' }} />
              <div style={{ height: '30px', width: '30px', borderRadius: '50%', background: '#74b9ff' }} />
              <div style={{ height: '30px', width: '30px', borderRadius: '50%', background: '#ffeaa7' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Live Events Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Happening Today</h2>
          <Link href="/explore" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>View all</Link>
        </div>

        <div className={styles.eventGrid}>
          <EventCard
            title="Tech Club Hackathon"
            time="10:00 AM - 4:00 PM"
            location="Innovation Hub"
            effort="High"
          />
          <EventCard
            title="Open Mic Night"
            time="6:00 PM - 8:00 PM"
            location="Student Lounge"
            effort="Low"
          />
          <EventCard
            title="Career Fair Info Session"
            time="1:00 PM - 2:00 PM"
            location="Auditorium B"
            effort="Low"
          />
        </div>
      </section>
    </div>
  );
}
