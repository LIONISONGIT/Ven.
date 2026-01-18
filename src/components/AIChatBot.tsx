'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Mic, Send, Sparkles } from 'lucide-react';
import styles from './AIChatBot.module.css';

interface Message {
    id: number;
    type: 'bot' | 'user';
    text: string;
}

export default function AIChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, type: 'bot', text: "Hey! I'm Ven AI 🤖. Looking for cool events or need to sort out your schedule?" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isListening, setIsListening] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg: Message = { id: Date.now(), type: 'user', text: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        // Simulate AI Response
        setTimeout(() => {
            const botMsg: Message = {
                id: Date.now() + 1,
                type: 'bot',
                text: "That sounds awesome! I've found 3 events matching that vibe. Would you like me to add them to your calendar?"
            };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    const toggleVoice = () => {
        setIsListening(!isListening);
        if (!isListening) {
            // Simulate voice input processing
            setTimeout(() => {
                setIsListening(false);
                setInputValue("What's happening this weekend?");
            }, 2000);
        }
    };

    return (
        <div className={styles.chatContainer}>
            <div className={styles.chatWindow} data-open={isOpen}>
                <div className={styles.header}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sparkles size={18} color="var(--accent-primary)" />
                        <span className={styles.title}>Ven Assistant</span>
                    </div>
                    <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        <X size={20} />
                    </button>
                </div>

                <div className={styles.messages}>
                    {messages.map((msg) => (
                        <div key={msg.id} className={`${styles.message} ${styles[msg.type]}`}>
                            {msg.text}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div className={styles.inputArea}>
                    <button
                        className={styles.voiceBtn}
                        data-listening={isListening}
                        onClick={toggleVoice}
                        title="Voice Input"
                    >
                        <Mic size={20} />
                    </button>
                    <input
                        className={styles.input}
                        placeholder="Ask anything..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        className={styles.voiceBtn}
                        onClick={handleSend}
                        style={{ color: 'var(--accent-primary)' }}
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>

            <button className={styles.toggleBtn} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>
        </div>
    );
}
