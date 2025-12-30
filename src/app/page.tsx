'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, Puzzle, Gamepad2, Trophy, ArrowRight, Zap, User, LogOut } from 'lucide-react';
import styles from './page.module.css';
import AuthModal from '@/components/AuthModal';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
    const [authModal, setAuthModal] = useState<{ open: boolean, type: 'login' | 'register' }>({ open: false, type: 'login' });
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkSession = async () => {
            try {
                const res = await fetch('/api/auth/me');
                const data = await res.json();
                if (data.user) {
                    setUser(data.user);
                }
            } catch (err) {
                console.error('Session check failed:', err);
            } finally {
                setIsLoading(false);
            }
        };
        checkSession();
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
        router.refresh();
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.logo}>
                    Tynker<span>Clone</span>
                </div>
                <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {isLoading ? null : user ? (
                        <>
                            <Link href="/dashboard" className={styles.linkText} style={{ marginRight: '1rem' }}>
                                My Dashboard
                            </Link>
                            <button onClick={handleLogout} className="btn btn-secondary" style={{ gap: '0.5rem' }}>
                                <LogOut size={16} /> Keluar
                            </button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => setAuthModal({ open: true, type: 'login' })} className="btn btn-secondary">
                                Masuk
                            </button>
                            <button onClick={() => setAuthModal({ open: true, type: 'register' })} className="btn btn-primary">
                                Registrasi
                            </button>
                        </>
                    )}
                </nav>
            </header>

            <main className={styles.hero}>
                <motion.div
                    className={styles.heroContent}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="badge glass" style={{ display: 'inline-flex', padding: '0.5rem 1rem', marginBottom: '1.5rem', borderRadius: '2rem', fontSize: '0.9rem', color: 'var(--primary-glow)', gap: '0.5rem' }}>
                        <Zap size={16} /> Platform Belajar Coding No. 1
                    </div>
                    <h1>
                        Mulai Petualangan <br />
                        <span style={{ color: 'var(--primary-glow)' }}>Coding-mu</span> Hari Ini!
                    </h1>
                    <p>
                        Belajar logika dan pemrograman dengan cara yang seru seperti bermain game.
                        Didesain khusus untuk pahlawan kecil kelas 1-6 SD agar siap menghadapi masa depan.
                    </p>
                    <div className={styles.ctaGroup}>
                        {user ? (
                            <Link href="/dashboard" className="btn btn-primary">
                                Lanjutkan Belajar <ArrowRight size={20} />
                            </Link>
                        ) : (
                            <button onClick={() => setAuthModal({ open: true, type: 'register' })} className="btn btn-primary">
                                Mulai Belajar Gratis <ArrowRight size={20} />
                            </button>
                        )}
                    </div>
                </motion.div>

                <motion.div
                    className={styles.heroImage}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className={styles.circle1}></div>
                    <motion.div
                        className={styles.character}
                        animate={{ y: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                        🚀
                    </motion.div>
                </motion.div>
            </main>

            <section className={styles.features}>
                {[
                    { icon: <Puzzle />, title: 'Blok Visual', desc: 'Tinggal tarik dan tempel blok kode. Tidak perlu ngetik ribet!' },
                    { icon: <Gamepad2 />, title: 'Game-Based', desc: 'Selesaikan teka-teki logika sambil membantu karakter mencapai tujuan.' },
                    { icon: <Trophy />, title: 'Dapatkan Bintang', desc: 'Kumpulkan bintang dan buka level baru yang lebih menantang.' }
                ].map((feature, i) => (
                    <motion.div
                        key={i}
                        className={styles.featureCard + " glass"}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                    >
                        <div className={styles.icon} style={{ color: i === 0 ? 'var(--primary-glow)' : i === 1 ? 'var(--secondary)' : 'var(--accent)' }}>
                            {feature.icon}
                        </div>
                        <h3>{feature.title}</h3>
                        <p>{feature.desc}</p>
                    </motion.div>
                ))}
            </section>

            <footer className={styles.footer}>
                <p>&copy; 2024 TynkerClone - Dibuat dengan ❤️ oleh Antigravity untuk Masa Depan Indonesia</p>
            </footer>

            <AuthModal
                isOpen={authModal.open}
                onClose={() => setAuthModal({ ...authModal, open: false })}
                type={authModal.type}
                onSwitch={() => setAuthModal({ open: true, type: authModal.type === 'login' ? 'register' : 'login' })}
            />
        </div>
    );
}
