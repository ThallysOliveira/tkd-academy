import './globals.css';
import type { ReactNode } from 'react';
export const metadata={title:'TKD Academy Gestão',description:'Gestão de academias de Taekwondo'};
export default function Layout({children}:{children:ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}