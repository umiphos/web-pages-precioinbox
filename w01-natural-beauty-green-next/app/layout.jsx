import './globals.css';
import {Header,Footer} from '@/components/shell';
export const metadata={title:{default:'Natural Beauty Green | Susana Tavira',template:'%s | Natural Beauty Green'},description:'Productos de cuidado personal, servicios profesionales y atención en Colima.',robots:{index:false,follow:false}};
export default function RootLayout({children}){return <html lang="es-MX"><body><a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3" href="#contenido">Saltar al contenido</a><Header/><main id="contenido">{children}</main><Footer/></body></html>;}
