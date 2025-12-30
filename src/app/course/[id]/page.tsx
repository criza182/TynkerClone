'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Anchor, Cpu, TreePine, Star, ArrowLeft, RotateCcw, ChevronRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import BlocklyEditor from '@/components/BlocklyEditor';
import styles from './game.module.css';
import { sounds } from '@/lib/soundUtils';

interface Level {
    id: string;
    levelNumber: number;
    title: string;
    description: string;
    puzzleData: string;
}

const themeConfig: Record<string, { icon: any, className: string, character: string, goal: string, color: string }> = {
    '1': { icon: Rocket, className: styles.themeSpace, character: '🚀', goal: '🛰️', color: '#6366f1' },
    '2': { icon: Anchor, className: styles.themeOcean, character: '🤿', goal: '🐚', color: '#0ea5e9' },
    '3': { icon: Cpu, className: styles.themeRobot, character: '🤖', goal: '⚙️', color: '#ec4899' },
    '4': { icon: TreePine, className: styles.themeJungle, character: '🦖', goal: '🥩', color: '#22c55e' },
    '5': { icon: Rocket, className: styles.themeMars, character: '🛸', goal: '🔋', color: '#f97316' },
};

export default function CoursePage({ params }: { params: { id: string } }) {
    const [levels, setLevels] = useState<Level[]>([]);
    const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
    const [characterPos, setCharacterPos] = useState({ x: 0, y: 0, rotation: 0 });
    const [isMoving, setIsMoving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<any>(null);
    const [showIntro, setShowIntro] = useState(true);
    const router = useRouter();

    const theme = themeConfig[params.id] || themeConfig['1'];
    const currentLevel = levels[currentLevelIdx];

    const puzzle = useMemo(() => {
        if (!currentLevel) return null;
        try {
            return JSON.parse(currentLevel.puzzleData);
        } catch (e) {
            return null;
        }
    }, [currentLevel]);

    useEffect(() => {
        const initializeCourse = async () => {
            try {
                // 1. Check Auth
                const authRes = await fetch('/api/auth/me');
                const authData = await authRes.json();
                if (!authData.user) {
                    router.push('/');
                    return;
                }
                setUser(authData.user);

                // 2. Load Real Levels from DB
                const levelsRes = await fetch(`/api/courses/${params.id}/levels`);
                const realLevels = await levelsRes.json();
                if (realLevels.error) throw new Error(realLevels.error);
                setLevels(realLevels);

                // 3. Fetch Progress to resume
                const progRes = await fetch('/api/progress');
                const progData = await progRes.json();
                const courseProgress = progData.filter((p: any) => p.level.courseId === params.id && p.completed);

                if (courseProgress.length > 0) {
                    const lastLevelNum = Math.max(...courseProgress.map((p: any) => p.level.levelNumber));
                    const nextIdx = Math.min(lastLevelNum, realLevels.length - 1);
                    setCurrentLevelIdx(nextIdx);
                }
            } catch (err) {
                console.error('Initialization failed:', err);
            } finally {
                setIsLoading(false);
            }
        };

        initializeCourse();
    }, [params.id, router]);

    useEffect(() => {
        if (puzzle) {
            setCharacterPos(puzzle.startPos);
            setShowIntro(true); // Show intro for each new level
        }
    }, [puzzle]);

    const handleRun = async (code: string) => {
        if (!puzzle || isMoving) return;
        setIsMoving(true);
        setShowSuccess(false);
        sounds?.playClick();

        const sequence: string[] = [];
        const moveForward = () => sequence.push('moveForward');
        const turnLeft = () => sequence.push('turnLeft');
        const turnRight = () => sequence.push('turnRight');

        try {
            const runner = new Function('moveForward', 'turnLeft', 'turnRight', code);
            runner(moveForward, turnLeft, turnRight);
        } catch (e) {
            sounds?.playError();
            alert("Ada kesalahan dalam kode-mu! 😅");
            setIsMoving(false);
            return;
        }

        let currentX = puzzle.startPos.x;
        let currentY = puzzle.startPos.y;
        let currentRot = puzzle.startPos.rotation;

        setCharacterPos({ x: currentX, y: currentY, rotation: currentRot });
        await new Promise(r => setTimeout(r, 300));

        for (const cmd of sequence) {
            if (cmd === 'moveForward') {
                const rad = (currentRot * Math.PI) / 180;
                currentX += Math.round(Math.cos(rad));
                currentY += Math.round(Math.sin(rad));
                sounds?.playMove();
            } else if (cmd === 'turnLeft') {
                currentRot -= 90;
                sounds?.playTurn();
            } else if (cmd === 'turnRight') {
                currentRot += 90;
                sounds?.playTurn();
            }

            if (currentX < 0 || currentX >= puzzle.gridSize || currentY < 0 || currentY >= puzzle.gridSize) {
                sounds?.playError();
                alert("Ups! Kamu keluar area! 😱");
                resetLevel();
                return;
            }

            setCharacterPos({ x: currentX, y: currentY, rotation: currentRot });
            await new Promise(r => setTimeout(r, 600));
        }

        setIsMoving(false);

        if (currentX === puzzle.goalPos.x && currentY === puzzle.goalPos.y) {
            sounds?.playWin();
            setShowSuccess(true);
            // Save progress to DB
            await fetch('/api/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    courseId: params.id,
                    levelNumber: currentLevel.levelNumber,
                    stars: 3 // Simplified for now
                })
            });
        } else {
            sounds?.playError();
            alert("Belum sampai tujuan! Coba lagi ya? 💪");
        }
    };

    const resetLevel = () => {
        if (puzzle) {
            setCharacterPos(puzzle.startPos);
            setShowSuccess(false);
            setIsMoving(false);
        }
    };

    const nextLevel = () => {
        if (currentLevelIdx < levels.length - 1) {
            setCurrentLevelIdx(prev => prev + 1);
            setShowSuccess(false);
        }
    };

    if (isLoading || !currentLevel || !puzzle) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
                <Loader2 className="animate-spin" size={48} color="var(--primary-glow)" />
            </div>
        );
    }

    return (
        <div className={`${styles.container} ${theme.className}`}>
            <AnimatePresence>
                {showIntro && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(15, 23, 42, 0.9)',
                            backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glass"
                            style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', border: `2px solid ${theme.color}` }}
                        >
                            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>{theme.character}</div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>MISI {currentLevel.levelNumber}</h2>
                            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
                                {currentLevel.description}
                            </p>
                            <button
                                onClick={() => { sounds?.playClick(); setShowIntro(false); }}
                                className="btn btn-primary"
                                style={{ width: '100%', justifyContent: 'center', padding: '1.2rem', fontSize: '1.1rem' }}
                            >
                                SAYA SIAP! 🚀
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className={styles.gameView}>
                <div className={styles.gameHeader}>
                    <Link href="/dashboard" className="btn btn-secondary" onClick={() => sounds?.playClick()}>
                        <ArrowLeft size={18} /> Kembali
                    </Link>
                    <div className={styles.levelBadge}>
                        LEVEL {currentLevel.levelNumber}: {currentLevel.title.toUpperCase()}
                    </div>
                    <div className={styles.starGroup}>
                        <Star fill="gold" color="gold" size={24} />
                        <Star fill="gold" color="gold" size={24} />
                        <Star fill="rgba(255,255,255,0.1)" color="rgba(255,255,255,0.3)" size={24} />
                    </div>
                </div>

                <div className={styles.grid} style={{
                    gridTemplateColumns: `repeat(${puzzle.gridSize}, 1fr)`,
                    gridTemplateRows: `repeat(${puzzle.gridSize}, 1fr)`
                }}>
                    {Array.from({ length: puzzle.gridSize * puzzle.gridSize }).map((_, i) => {
                        const x = i % puzzle.gridSize;
                        const y = Math.floor(i / puzzle.gridSize);
                        const isGoal = x === puzzle.goalPos.x && y === puzzle.goalPos.y;
                        return (
                            <div key={i} className={styles.cell}>
                                {isGoal && <div className={styles.goal}>{theme.goal}</div>}
                            </div>
                        );
                    })}

                    <motion.div
                        className={styles.character}
                        animate={{
                            left: `${(characterPos.x / puzzle.gridSize) * 100}%`,
                            top: `${(characterPos.y / puzzle.gridSize) * 100}%`,
                            rotate: characterPos.rotation,
                            scale: isMoving ? [1, 1.1, 1] : 1
                        }}
                        transition={{ duration: 0.5 }}
                        style={{ width: `${100 / puzzle.gridSize}%`, height: `${100 / puzzle.gridSize}%`, fontSize: '2.5rem' }}
                    >
                        {theme.character}
                        {isMoving && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                style={{ position: 'absolute', background: theme.color, borderRadius: '50%', width: '10px', height: '10px', filter: 'blur(5px)' }}
                            />
                        )}
                    </motion.div>
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-muted)' }}>Misi: Bawa karaktermu ke tujuan!</p>
                </div>

                <AnimatePresence>
                    {showSuccess && (
                        <motion.div
                            className="glass"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            style={{
                                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                                padding: '3rem', textAlign: 'center', zIndex: 100, border: '2px solid var(--accent)'
                            }}
                        >
                            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>LUAR BIASA! 🎉</h2>
                            <p style={{ marginBottom: '2rem' }}>Kamu berhasil menyelesaikan misi ini dengan sempurna.</p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                <button onClick={resetLevel} className="btn btn-secondary"><RotateCcw size={18} /> Ulangi</button>
                                <button onClick={nextLevel} className="btn btn-primary">Level Berikutnya <ChevronRight size={18} /></button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className={styles.editorArea}>
                <BlocklyEditor onRun={handleRun} />
            </div>
        </div>
    );
}
