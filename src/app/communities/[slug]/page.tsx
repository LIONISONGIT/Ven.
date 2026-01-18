import Link from 'next/link';
import { ArrowLeft, Calendar, Users } from 'lucide-react';

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // Mock Data (would fetch based on slug)
    const communityName = slug.charAt(0).toUpperCase() + slug.slice(1);

    return (
        <div style={{ paddingTop: 'calc(var(--navbar-height) + 2rem)', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem', minHeight: '100vh' }}>
            <Link href="/communities" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--gray-400)' }}>
                <ArrowLeft size={18} /> Back to Communities
            </Link>

            <div className="glass-panel" style={{ padding: '3rem', display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                    ✨
                </div>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem' }}>{communityName} Community</h1>
                    <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--gray-400)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Users size={18} /> 1.2k Members</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={18} /> 3 Upcoming Events</span>
                    </div>
                </div>
                <button className="btn btn-primary" style={{ marginLeft: 'auto' }}>Join Community</button>
            </div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1.5rem' }}>Upcoming Events</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {/* Reusing a mock event card structure specifically for this page or modify EventCard to be server component compatible if fetching data, but client component is fine too */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontWeight: 700, fontSize: '1.25rem' }}>{communityName} Weekly Meetup</h3>
                    <p style={{ color: 'var(--gray-400)', marginTop: '0.5rem' }}>Join us for our weekly session.</p>
                </div>
            </div>
        </div>
    );
}
