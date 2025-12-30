import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Clearing existing levels and progress...');
    await prisma.userProgress.deleteMany({});
    await prisma.level.deleteMany({});

    // Helper to generate a varied goal position that isn't (0,0)
    const getGoalPos = (i: number, gridSize: number) => {
        // Simple logic to ensure goal moves around but stays within grid
        // and is never at (0,0) for the first level onwards
        const x = (i + 2) % gridSize;
        const y = Math.min(Math.floor((i + 3) / 1.5), gridSize - 1);
        return { x, y };
    };

    // 1. Space Explorer (Sequence)
    console.log('Seeding Space Explorer...');
    await prisma.course.upsert({
        where: { id: '1' },
        update: { title: 'Space Explorer', description: 'Belajar urutan instruksi dasar untuk membimbing roket.' },
        create: {
            id: '1',
            title: 'Space Explorer',
            description: 'Belajar urutan instruksi dasar untuk membimbing roket.',
            thumbnail: '🚀',
        }
    });

    for (let i = 0; i < 10; i++) {
        await prisma.level.create({
            data: {
                courseId: '1',
                levelNumber: i + 1,
                title: `Misi Ruang Angkasa ${i + 1}`,
                description: `Bantu roket mencapai stasiun ruang angkasa di level ${i + 1}!`,
                puzzleData: JSON.stringify({
                    gridSize: 5,
                    startPos: { x: 0, y: 0, rotation: 0 },
                    goalPos: getGoalPos(i, 5),
                    obstacles: []
                })
            }
        });
    }

    // 2. Ocean Clean-up (Loops)
    console.log('Seeding Ocean Clean-up...');
    await prisma.course.upsert({
        where: { id: '2' },
        update: { title: 'Ocean Clean-up', description: 'Gunakan pengulangan (loops) untuk membersihkan sampah laut.' },
        create: {
            id: '2',
            title: 'Ocean Clean-up',
            description: 'Gunakan pengulangan (loops) untuk membersihkan sampah laut.',
            thumbnail: '⚓',
        }
    });

    for (let i = 0; i < 10; i++) {
        await prisma.level.create({
            data: {
                courseId: '2',
                levelNumber: i + 1,
                title: `Pembersihan Laut ${i + 1}`,
                description: `Gunakan blok 'Ulangi' untuk mengambil semua sampah di level ${i + 1}.`,
                puzzleData: JSON.stringify({
                    gridSize: 6,
                    startPos: { x: 0, y: 0, rotation: 0 },
                    goalPos: getGoalPos(i, 6),
                    items: [{ x: (i + 1) % 6, y: Math.floor((i + 2) / 2) % 6 }]
                })
            }
        });
    }

    // 3. Robot City (Conditionals)
    console.log('Seeding Robot City...');
    await prisma.course.upsert({
        where: { id: '3' },
        update: { title: 'Robot City', description: 'Gunakan logika IF (conditionals) untuk memperbaiki robot.' },
        create: {
            id: '3',
            title: 'Robot City',
            description: 'Gunakan logika IF (conditionals) untuk memperbaiki robot.',
            thumbnail: '🤖',
        }
    });

    for (let i = 0; i < 10; i++) {
        await prisma.level.create({
            data: {
                courseId: '3',
                levelNumber: i + 1,
                title: `Perbaikan Robot ${i + 1}`,
                description: `Bantu robot memutuskan jalan mana yang aman menggunakan sensor!`,
                puzzleData: JSON.stringify({
                    gridSize: 7,
                    startPos: { x: 0, y: 0, rotation: 0 },
                    goalPos: getGoalPos(i, 7),
                    branches: [{ x: Math.floor(i / 2) + 1, y: Math.floor(i / 3) + 1, type: 'if_else' }]
                })
            }
        });
    }

    // 4. Logic Jungle (Advanced)
    console.log('Seeding Logic Jungle...');
    await prisma.course.upsert({
        where: { id: '4' },
        update: { title: 'Logic Jungle', description: 'Gabungkan semua konsep untuk menjelajahi hutan prasejarah.' },
        create: {
            id: '4',
            title: 'Logic Jungle',
            description: 'Gabungkan semua konsep untuk menjelajahi hutan prasejarah.',
            thumbnail: '🌴',
        }
    });

    for (let i = 0; i < 10; i++) {
        await prisma.level.create({
            data: {
                courseId: '4',
                levelNumber: i + 1,
                title: `Petualangan Rimba ${i + 1}`,
                description: `Uji kemampuan koding-mu dengan tantangan yang kompleks!`,
                puzzleData: JSON.stringify({
                    gridSize: 8,
                    startPos: { x: 0, y: 0, rotation: 0 },
                    goalPos: getGoalPos(i, 8),
                    hazards: [{ x: (i * 2) % 8, y: (i * 3) % 8 }]
                })
            }
        });
    }

    // 5. Mars Colony (Variables & Functions)
    console.log('Seeding Mars Colony...');
    await prisma.course.upsert({
        where: { id: '5' },
        update: { title: 'Mars Colony', description: 'Gunakan Variabel dan Fungsi untuk mengelola koloni di Mars.' },
        create: {
            id: '5',
            title: 'Mars Colony',
            description: 'Gunakan Variabel dan Fungsi untuk mengelola koloni di Mars.',
            thumbnail: '🛸',
        }
    });

    for (let i = 0; i < 10; i++) {
        await prisma.level.create({
            data: {
                courseId: '5',
                levelNumber: i + 1,
                title: `Koloni Mars ${i + 1}`,
                description: `Optimalkan tugas koloni menggunakan Variabel dan Fungsi!`,
                puzzleData: JSON.stringify({
                    gridSize: 10,
                    startPos: { x: 0, y: 0, rotation: 0 },
                    goalPos: getGoalPos(i, 10),
                    items: [{ x: (i + 1) % 10, y: (i + 2) % 10 }]
                })
            }
        });
    }

    console.log('Database seeded successfully! 🌱');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
