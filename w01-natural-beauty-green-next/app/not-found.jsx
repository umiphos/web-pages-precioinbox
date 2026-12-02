import Link from 'next/link';
import {Button} from '@/components/ui/button';
export default function NotFound(){return <section className="shell py-24"><p className="eyebrow mb-4">404</p><h1 className="display-title">Página no encontrada.</h1><Button asChild className="mt-8"><Link href="/">Volver al inicio</Link></Button></section>;}
