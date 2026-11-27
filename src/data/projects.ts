import type { ImageMetadata } from 'astro:assets';
import equiptracker from '../assets/equiptracker.png';
import pinoleroPrints from '../assets/pinoleroPrints.png';
import copycat from '../assets/copycat.png';
import far from '../assets/far.png';

export interface Project {
  slug: string;
  name: string;
  kind: 'demo' | 'code';
  label: string;
  eyebrow: string;
  description: string;
  result: string;
  stack: string[];
  image: ImageMetadata;
  imageAlt: string;
  href: string;
  hrefLabel: string;
  repo?: string;
  repoLabel?: string;
  demo?: string;
  demoLabel?: string;
  problem: string;
  solution: string;
  decisions: string[];
}

export const projects: Project[] = [
  {
    slug: 'equiptracker',
    name: 'EquipTracker',
    kind: 'demo',
    label: 'PROFESIONAL',
    eyebrow: 'Producto completo · inventario de TI',
    description: 'Sistema de inventario de TI con API REST, aplicación de escritorio y sitio público con demo interactiva.',
    result: 'Equipos, operadores, asignaciones e incidencias gestionados desde una sola aplicación. El sitio y la demo muestran el flujo con datos ficticios, sin exponer el sistema real.',
    stack: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Pydantic',
      'PostgreSQL',
      'Alembic',
      'Docker',
      'Tauri v2',
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Astro 7',
      'GitHub Pages'
    ],
    image: equiptracker,
    imageAlt: 'Captura del sitio público de EquipTracker',
    href: 'https://equiptracker.rk8.dev',
    hrefLabel: 'Ver sitio',
    repo: 'https://github.com/RK8hub/EquipTracker',
    repoLabel: 'Ver código del sitio',
    demo: 'https://demo.equiptracker.rk8.dev',
    demoLabel: 'Ver demo interactiva',
    problem: 'Había que registrar equipos de TI, operadores, asignaciones e incidencias en un solo lugar y, además, explicar el producto en público sin exponer datos ni accesos reales.',
    solution: 'Construí el producto completo: una API REST en FastAPI con SQLAlchemy y Pydantic, PostgreSQL migrado con Alembic y despliegue dockerizado; un cliente de escritorio con Tauri v2, React 19, TypeScript, Vite y Tailwind CSS v4; y el sitio público en Astro con una demo interactiva. El código publicado en GitHub corresponde al sitio; la API y el cliente se distribuyen por separado.',
    decisions: [
      'Backend y cliente en repositorios separados: Python, Alembic y Docker por un lado; Tauri, React y Vite por otro. El empaquetado de escritorio no arrastra dependencias de Python.',
      'SQLite en desarrollo y PostgreSQL en producción con el mismo ORM; los cambios de esquema se versionan con Alembic.',
      'Autenticación con JWT y contratos validados con Pydantic, sin credenciales embebidas en el cliente.',
      'El sitio público es estático y la demo usa datos ficticios en memoria: el producto real queda fuera del alcance del visitante.'
    ]
  },
  {
    slug: 'pinoleroPrints',
    name: 'PinoleroPrints',
    kind: 'demo',
    label: 'PROFESIONAL',
    eyebrow: 'Presencia digital local',
    description: 'Web de diseño, sublimación, DTF, bordado y grabado láser en Nicaragua.',
    result: 'Reunió servicios, catálogo, preguntas frecuentes y cotizaciones en un mismo sitio, con enlaces directos a WhatsApp.',
    stack: ['Astro v6', 'Tailwind CSS v4', 'pnpm', 'GitHub Pages'],
    image: pinoleroPrints,
    imageAlt: 'Captura de la web de PinoleroPrints mostrando servicios de impresión y sublimación',
    href: 'https://pinoleroprints.rk8.dev',
    hrefLabel: 'Ver sitio',
    repo: 'https://github.com/RK8-HQ/PinoleroPrints',
    repoLabel: 'Ver código',
    problem: 'La oferta de servicios y productos estaba repartida entre publicaciones y mensajes; no había un lugar claro para ver el catálogo y pedir una cotización.',
    solution: 'Un sitio estático con secciones de servicios, catálogo con fichas de producto, empresas y FAQ, y cotizaciones que abren WhatsApp. Desplegado en GitHub Pages mediante GitHub Actions con pnpm.',
    decisions: [
      'Contenido tipado y separado de la vista en src/constants; componentes Astro reutilizables.',
      'Imágenes en WebP, metadatos canónicos, Open Graph, Twitter Cards y datos estructurados LocalBusiness.',
      'El número de WhatsApp del sitio es el del negocio: +505 8820 7075.'
    ]
  },
  {
    slug: 'copycat',
    name: 'Copycat',
    kind: 'code',
    label: 'PERSONAL',
    eyebrow: 'CLI de productividad',
    description: 'Copia el contenido de un archivo al portapapeles y lo muestra resaltado.',
    result: 'Un solo comando deja el archivo listo para pegar y muestra el contenido con números de línea en la terminal.',
    stack: ['Python 3.10+', 'Rich', 'pytest'],
    image: copycat,
    imageAlt: 'Vista previa del código de Copycat: comando copycat y salida resaltada en terminal',
    href: 'https://github.com/RK8hub/Copycat',
    hrefLabel: 'Ver código',
    problem: 'Copiar un archivo al portapapeles obligaba a abrirlo y seleccionar el contenido manualmente.',
    solution: 'Una CLI que lee la ruta, copia el contenido y lo imprime con resaltado de sintaxis. Probada con pytest y publicada bajo licencia MIT.',
    decisions: [
      'En Linux depende de xclip, xsel o wl-clipboard; en macOS y Windows funciona sin configuración extra.',
      'Incluye la opción --quiet para copiar sin imprimir el archivo.'
    ]
  },
  {
    slug: 'far',
    name: 'F.A.R',
    kind: 'code',
    label: 'PERSONAL',
    eyebrow: 'Routing para Flet',
    description: 'Routing tipo Next.js para aplicaciones Flet.',
    result: 'Las vistas se registran automáticamente desde views/ y conviven con rutas definidas a mano.',
    stack: ['Python', 'Flet 0.28'],
    image: far,
    imageAlt: 'Vista previa del código de F.A.R: carpeta views y definición de una vista con Template',
    href: 'https://github.com/RK8hub/F.A.R',
    hrefLabel: 'Ver código',
    problem: 'En Flet cada vista debía registrarse manualmente, repitiendo configuración a medida que crecía la aplicación.',
    solution: 'Un sistema que detecta archivos views/*_view.py y genera las rutas, sin eliminar las rutas manuales.',
    decisions: [
      'Convención de nombres: el archivo termina en _view.py y la variable principal se llama igual que el archivo.',
      'El modo híbrido permite combinar rutas automáticas y manuales en la misma aplicación.',
      'El repositorio incluye requirements.txt con Flet 0.28.3 y ejemplos en views/.'
    ]
  }
];
