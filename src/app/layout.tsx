import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tynker Clone - Belajar Logika Seru!',
    description: 'Platform belajar pemrograman untuk anak-anak dengan cara yang menyenangkan dan interaktif.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id">
            <body>
                <main>{children}</main>
            </body>
        </html>
    );
}
