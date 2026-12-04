import Link from 'next/link';
import {redirect} from 'next/navigation';
import {getSession} from '@/lib/auth';

const items=[
 ['/v7','Modules V7','✦'],
 ['/dashboard','Tableau de bord','◫'],['/clients','Cabinet / clients','▦'],['/dossiers','Dossiers','▣'],['/employees','Salariés','♙'],['/contracts','Contrats & sorties','⌁'],['/payroll','Cycle de paie','✓'],['/imports','Imports','⇧'],['/rubrics','Rubriques','≡'],['/absences','Absences & congés','○'],['/loans','Prêts & avances','↔'],['/reports','Contrôles N/N-1','↗'],['/declarations','Déclarations & exports','▤'],['/portal','Portail salarié','◎'],['/compliance','Conformité CI','◆'],['/settings','Paramètres','⚙']
];
export default async function AppShell({children}:{children:React.ReactNode}){
 const session=await getSession(); if(!session)redirect('/login');
 return <div className="shell"><aside className="sidebar"><div className="brand"><img src="/payohada-logo.png" alt="PAYOHADA"/></div><div className="workspace"><small>ESPACE</small><strong>PAYOHADA · V7</strong></div><nav className="nav">{items.map(([href,label,icon])=><Link key={href} href={href}><span className="navicon">{icon}</span>{label}</Link>)}</nav><div className="sidebar-footer"><div className="avatar">{session.name?.slice(0,2).toUpperCase()||'AP'}</div><div><strong>{session.name}</strong><small>Session sécurisée</small></div><form action="/api/auth/logout" method="post"><button title="Déconnexion" className="logout">↗</button></form></div></aside><main className="content">{children}</main></div>
}
