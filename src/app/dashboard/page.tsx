'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, Anchor, Cpu, TreePine, Lock, CheckCircle2, Star, Loader2, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ScoreLeaderboard from '@/components/ScoreLeaderboard';

interface UserProgress {
    levelId: string;
    completed: boolean;
    stars: number;
    level: {
        courseId: string;
        levelNumber: number;
    }
}

const moduleTemplates = [
    {
        id: '1',
        title: 'Space Explorer',
        desc: 'Belajar urutan instruksi dasar untuk membimbing roket.',
        icon: <Rocket size={40} />,
        color: '#6366f1',
        levels: 10,
    },
    {
        id: '2',
        title: 'Ocean Clean-up',
        desc: 'Gunakan pengulangan (loops) untuk membersihkan sampah laut.',
        icon: <Anchor size={40} />,
        color: '#0ea5e9',
        levels: 10,
    },
    {
        id: '3',
        title: 'Robot City',
        desc: 'Gunakan logika IF (conditionals) untuk memperbaiki robot.',
        icon: <Cpu size={40} />,
        color: '#ec4899',
        levels: 10,
    },
    {
        id: '4',
        title: 'Dino Jungle',
        desc: 'Gabungkan semua konsep untuk menjelajahi hutan prasejarah.',
        icon: <TreePine size={40} />,
        color: '#22c55e',
        levels: 10,
    },
    {
        id: '5',
        title: 'Mars Colony',
        desc: 'Gunakan Variabel dan Fungsi untuk mengelola koloni di Mars.',
        icon: <Rocket size={40} />, // Reuse Rocket or use something else if available
        color: '#f97316',
        levels: 10,
    }
];

export default function Dashboard() {
    const [user, setUser] = useState<any>(null);
    const [progress, setProgress] = useState<UserProgress[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                // Check session
                const authRes = await fetch('/api/auth/me');
                const authData = await authRes.json();

                if (!authData.user) {
                    router.push('/');
                    return;
                }
                setUser(authData.user);

                // Fetch progress
                const progRes = await fetch('/api/progress');
                const progData = await progRes.json();
                setProgress(progData);
            } catch (err) {
                console.error('Failed to load dashboard:', err);
            } finally {
                setIsLoading(false);
            }
        };

        loadDashboard();
    }, [router]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
    };

    if (isLoading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
                <Loader2 className="animate-spin" size={48} color="var(--primary-glow)" />
            </div>
        );
    }

    // Calculate aggregated stats
    const totalStars = progress.reduce((sum, p) => sum + p.stars, 0);
    const totalXP = totalStars * 50;

    const modules = moduleTemplates.map(m => {
        const completedLevels = progress.filter(p => p.level.courseId === m.id && p.completed).length;
        const isLocked = m.id !== '1' && progress.filter(p => p.level.courseId === (parseInt(m.id) - 1).toString()).length < 5; // Simple lock logic: finish 5 levels of prev module
        return {
            ...m,
            completed: completedLevels,
            locked: false // For now keep all unlocked as requested to be able to "Continue"
        };
    });

    return (
        <div style={{ minHeight: '100vh', padding: '2rem', background: '#0f172a' }}>
            <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Halo, {user?.username}! 👋</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Siap untuk melanjutkan petualangan coding-mu hari ini?</p>
                </div>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div className="glass" style={{ padding: '1rem 2rem', borderRadius: '1rem', display: 'flex', gap: '1.5rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--accent)' }}>{totalXP}</div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>XP</div>
                        </div>
                        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--secondary)' }}>{totalStars}</div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Bintang</div>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.8rem' }}>
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {modules.map((module, i) => (
                    <motion.div
                        key={module.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass"
                        style={{
                            padding: '2rem',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        {module.completed > 0 && (
                            <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--primary-glow)' }}>
                                <CheckCircle2 size={24} />
                            </div>
                        )}

                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '1.5rem',
                            background: `${module.color}20`,
                            color: module.color,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginBottom: '1.5rem'
                        }}>
                            {module.icon}
                        </div>

                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{module.title}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem', height: '3rem' }}>
                            {module.desc}
                        </p>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                                <span>Progress</span>
                                <span>{Math.round((module.completed / module.levels) * 100)}%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(module.completed / module.levels) * 100}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    style={{ height: '100%', background: module.color }}
                                />
                            </div>
                        </div>

                        <Link href={`/course/${module.id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            {module.completed > 0 ? 'Lanjutkan Belajar' : 'Mulai Petualangan'}
                        </Link>
                    </motion.div>
                ))}
            </div>

            <section style={{ marginTop: '4rem' }} className="glass">
                <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ fontSize: '3rem' }}>🏆</div>
                    <div>
                        <h3>Papan Peringkat</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Lihat peringkatmu dibandingkan teman-teman yang lain!</p>
                    </div>
                    <button onClick={() => setShowLeaderboard(true)} className="btn btn-secondary" style={{ marginLeft: 'auto' }}>Lihat Skor</button>
                </div>
            </section>

            <ScoreLeaderboard isOpen={showLeaderboard} onClose={() => setShowLeaderboard(false)} />
        </div>
    );
}
