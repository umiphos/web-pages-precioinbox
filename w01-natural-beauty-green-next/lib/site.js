export const site = {
 name:'Natural Beauty Green', owner:'Susana Tavira', location:'Villa de Álvarez, Colima, México', phone:'312 105 3273', whatsapp:'523121053273',
 nav:[['Inicio','/'],['Productos','/productos/'],['Servicios','/servicios/'],['Tratamientos','/tratamientos/'],['Nosotros','/nosotros/'],['Contacto','/contacto/']],
 // Confirmar URLs, credenciales, dirección y horarios antes de publicar.
 catalogUrl:'', email:'', socials:[],
};
export function whatsapp(message='Hola, me gustaría recibir información de Natural Beauty Green.') {return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;}
export const products=[
 {slug:'jabones-artesanales',name:'Jabones artesanales',category:'Cuidado personal',image:'/images/jabones.webp',description:'Variedades de lavanda, sábila, bicarbonato y otras presentaciones. Consulta las opciones disponibles.',detail:'Jabones en barra. Consulta ingredientes, presentación y disponibilidad de cada variedad antes de elegir.',ingredients:'Por confirmar según la variedad.',format:'Barra',price:null},
 {slug:'romero',name:'Romero',category:'Aceites de masaje',image:'/images/romero.webp',description:'Aceite para masaje con esencia de romero y lavanda, según el catálogo de la marca.',detail:'Presentación de uso tópico para masaje. Consulta el etiquetado y las precauciones de uso.',ingredients:'Extracto y esencia de romero y lavanda (según material facilitado).',format:'Frasco con dosificador',price:null},
];
// No publicar suplementos, CBD ni afirmaciones terapéuticas sin revisión previa.
export const services=[
 {id:'legal',number:'01',title:'Servicios jurídicos',label:'Derecho',description:'Información y contacto para solicitar orientación jurídica con Susana Tavira. Consulta áreas de práctica y disponibilidad.',icon:'Scale'},
 {id:'publicidad',number:'02',title:'Publicidad y redes sociales',label:'Comunicación',description:'Conoce las opciones de publicidad y gestión de presencia digital para negocios y proyectos.',icon:'Megaphone'},
 {id:'diario',number:'03',title:'Diario de Colima',label:'Medios',description:'Actividad profesional en el Diario de Colima. Consulta directamente las modalidades de colaboración y contacto.',icon:'Newspaper'},
];
export const treatments=[
 {title:'Cuidado facial',description:'Consulta las opciones de cuidado estético facial, su alcance y las condiciones de cada sesión.',icon:'Sparkles'},
 {title:'Cuidado corporal',description:'Información sobre servicios de belleza y cuidado corporal disponibles.',icon:'Flower2'},
 {title:'Masaje y bienestar',description:'Consulta las modalidades de masaje y relajación, contraindicaciones y disponibilidad.',icon:'HandHeart'},
];
