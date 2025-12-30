'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Star, Zap, Loader2 } from 'lucide-react';

interface LeaderboardUser {
    id: string;
    username: string;
    stars: number;
    xp: number;
}

export default function ScoreLeaderboard({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isOpen) {
            fetch('/api/leaderboard')
                .then(res => res.json())
                .then(data => {
                    setLeaderboard(data);
                    setIsLoading(false);
                });
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)' }}
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="glass"
                        style={{
                            width: '100%',
                            maxWidth: '600px',
                            maxHeight: '80vh',
                            display: 'flex',
                            flexDirection: 'column',
                            position: 'relative',
                            zIndex: 1001,
                            overflow: 'hidden',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <header style={{ padding: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Trophy size={32} color="gold" />
                                <h2 style={{ fontSize: '1.8rem' }}>Papan Peringkat</h2>
                            </div>
                            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={24} /></button>
                        </header>

                        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                            {isLoading ? (
                                <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><Loader2 className="animate-spin" size={40} /></div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {leaderboard.map((user, i) => (
                                        <div
                                            key={user.id}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                padding: '1.2rem',
                                                background: i === 0 ? 'rgba(234, 179, 8, 0.1)' : 'rgba(255,255,255,0.03)',
                                                borderRadius: '1rem',
                                                border: i === 0 ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid rgba(255,255,255,0.05)'
                                            }}
                                        >
                                            <div style={{ width: '40px', fontWeight: 'bold', fontSize: '1.2rem', opacity: 0.5 }}>#{i + 1}</div>
                                            <div style={{ flex: 1, fontWeight: 'bold', fontSize: '1.1rem' }}>{user.username}</div>
                                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'gold' }}>
                                                    <Star size={18} fill="gold" /> {user.stars}
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-glow)' }}>
                                                    <Zap size={18} fill="currentColor" /> {user.xp} XP
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
