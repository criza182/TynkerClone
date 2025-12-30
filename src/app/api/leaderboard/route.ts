import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                username: true,
                progress: {
                    select: {
                        stars: true
                    }
                }
            },
            take: 10
        });

        const leaderboard = users.map(user => {
            const totalStars = user.progress.reduce((sum, p) => sum + p.stars, 0);
            const totalXP = totalStars * 50; // Simple XP formula
            return {
                id: user.id,
                username: user.username,
                stars: totalStars,
                xp: totalXP
            };
        }).sort((a, b) => b.xp - a.xp);

        return NextResponse.json(leaderboard);
    } catch (error) {
        console.error('Leaderboard Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
