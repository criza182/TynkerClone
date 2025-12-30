import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const levels = await prisma.level.findMany({
            where: { courseId: params.id },
            orderBy: { levelNumber: 'asc' }
        });

        return NextResponse.json(levels);
    } catch (error) {
        console.error('Fetch Levels Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
