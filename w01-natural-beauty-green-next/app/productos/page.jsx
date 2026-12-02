import {PageIntro,ContactBand} from '@/components/content';
import {Catalog} from '@/components/catalog';
import {site} from '@/lib/site';
import {Button} from '@/components/ui/button';
export const metadata={title:'Productos'};
export default function Page(){return <><PageIntro label="Natural Beauty Green / Colección" title="Productos para el cuidado personal." description="Explora una selección de la marca. Consulta información de ingredientes, precios y disponibilidad antes de adquirir cualquier producto."/ ><section className="shell section-space"><Catalog/>{site.catalogUrl&&<Button className="mt-8" asChild><a href={site.catalogUrl}>Ver catálogo completo</a></Button>}<p className="mt-8 text-sm leading-relaxed text-muted-foreground">Selección inicial. Las fichas informativas no sustituyen el etiquetado del producto ni la orientación de un profesional de salud.</p></section><ContactBand/></>;}
