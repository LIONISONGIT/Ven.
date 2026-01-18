'use client';

import { useState } from 'react';
import { Upload, X, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import styles from './SmartAddModal.module.css';

interface SmartAddModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SmartAddModal({ isOpen, onClose }: SmartAddModalProps) {
    const [activeTab, setActiveTab] = useState<'manual' | 'screenshot'>('screenshot');
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState<null | any>(null);

    if (!isOpen) return null;

    const handleFileUpload = () => {
        setIsScanning(true);
        // Simulate AI Processing
        setTimeout(() => {
            setIsScanning(false);
            setScanResult({
                title: "Design Systems Workshop",
                date: "Tomorrow",
                time: "5:00 PM",
                location: "Room 101",
                confidence: 0.98
            });
        }, 2500);
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Add to Calendar</h2>
                    <button onClick={onClose} className={styles.closeBtn}><X size={20} /></button>
                </div>

                <div className={styles.tabs}>
                    <button
                        className={styles.tab}
                        data-active={activeTab === 'screenshot'}
                        onClick={() => setActiveTab('screenshot')}
                    >
                        <Sparkles size={16} /> AI Scan
                    </button>
                    <button
                        className={styles.tab}
                        data-active={activeTab === 'manual'}
                        onClick={() => setActiveTab('manual')}
                    >
                        Manual Entry
                    </button>
                </div>

                <div className={styles.content}>
                    {activeTab === 'screenshot' ? (
                        !scanResult ? (
                            <div className={styles.uploadZone} onClick={handleFileUpload}>
                                {isScanning ? (
                                    <div className={styles.scanning}>
                                        <div className={styles.scanLine} />
                                        <Sparkles size={32} className={styles.pulseIcon} />
                                        <p>Extracting event details...</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className={styles.uploadIcon}>
                                            <Upload size={32} />
                                        </div>
                                        <h3>Upload Screenshot / Poster</h3>
                                        <p>Ven AI will auto-fill details from your image.</p>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className={styles.result}>
                                <div className={styles.successHeader}>
                                    <Sparkles size={18} color="var(--accent-primary)" />
                                    <span>Found Event!</span>
                                </div>
                                <div className={styles.field}>
                                    <label>Title</label>
                                    <input defaultValue={scanResult.title} />
                                </div>
                                <div className={styles.row}>
                                    <div className={styles.field}>
                                        <label>Date</label>
                                        <input defaultValue={scanResult.date} />
                                    </div>
                                    <div className={styles.field}>
                                        <label>Time</label>
                                        <input defaultValue={scanResult.time} />
                                    </div>
                                </div>
                                <div className={styles.field}>
                                    <label>Location</label>
                                    <input defaultValue={scanResult.location} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    <input type="checkbox" id="whatsapp" />
                                    <label htmlFor="whatsapp" style={{ fontSize: '0.9rem', color: 'var(--gray-800)' }}>Get WhatsApp Reminders 📱</label>
                                </div>
                                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }} onClick={onClose}>
                                    Confirm & Add
                                </button>
                            </div>
                        )
                    ) : (
                        <div className={styles.manualForm}>
                            <p style={{ color: 'var(--gray-400)', textAlign: 'center' }}>Manual form would go here...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
