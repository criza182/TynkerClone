import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const progress = await prisma.userProgress.findMany({
            where: { userId: session.userId },
            include: {
                level: {
                    select: {
                        courseId: true,
                        levelNumber: true
                    }
                }
            }
        });

        return NextResponse.json(progress);
    } catch (error) {
        console.error('Fetch Progress Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { courseId, levelNumber, stars } = await request.json();

        // Find the level ID based on courseId and levelNumber
        const level = await prisma.level.findFirst({
            where: {
                courseId,
                levelNumber
            }
        });

        if (!level) {
            return NextResponse.json({ error: 'Level not found' }, { status: 404 });
        }

        const progress = await prisma.userProgress.upsert({
            where: {
                userId_levelId: {
                    userId: session.userId,
                    levelId: level.id
                }
            },
            update: {
                completed: true,
                stars: Math.max(stars || 0, 0) // Placeholder logic for stars
            },
            create: {
                userId: session.userId,
                levelId: level.id,
                completed: true,
                stars: stars || 0
            }
        });

        return NextResponse.json(progress);
    } catch (error) {
        console.error('Save Progress Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
