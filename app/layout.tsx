import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'PAYOHADA SaaS', description: 'Plateforme de paie multi-pays pour entreprises et cabinets.' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
