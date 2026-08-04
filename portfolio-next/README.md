# Portafolio Personal

Bienvenido a mi portafolio digital, un espacio diseñado para mostrar mi trabajo, mis habilidades y mi visión como desarrollador web. Este proyecto es una experiencia interactiva y elegante construida con las últimas tecnologías del ecosistema React.

## Sobre el proyecto

Este sitio es un portafolio profesional que reúne:

- una presentación clara y moderna de mis servicios
- una sección de proyectos con enlaces directos a prototipos y detalles
- una sección de certificaciones y proceso de trabajo
- un diseño responsive con animaciones suaves y transiciones fluidas
- una navegación optimizada para escritorio y móvil

La estructura está pensada para que visitantes y reclutadores encuentren rápidamente quién soy, qué ofrezco y cómo contactarme.

## Mi trayectoria

Soy un desarrollador apasionado por el diseño digital y la experiencia de usuario. Mi trayectoria combina:

- la creación de sitios web con identidad visual fuerte
- el trabajo con interfaces interactivas y animadas
- la implementación de componentes reutilizables y responsivos
- la integración de prototipos y contenidos de diseño con código real

En este portafolio, presento proyectos que reflejan creatividad, cuidado en los detalles y una comprensión sólida de cómo comunicar ideas digitales con claridad.

## Tecnologías utilizadas

Este proyecto se construyó con una pila moderna y orientada al rendimiento:

- **Next.js 16**: para el rendering rápido y la estructura de la aplicación
- **React 19**: para componentes declarativos y control de estado
- **Tailwind CSS v4**: para estilos utilitarios limpios, rápidos y responsivos
- **Framer Motion**: para animaciones fluidas y microinteracciones visuales
- **GSAP**: para efectos avanzados de carrusel y movimiento
- **TypeScript**: para seguridad de tipos y mejor mantenibilidad
- **Lucide React**: para iconografía refinada y consistente
- **shadcn + Tailwind**: para componentes UI bien estructurados y personalizables

## Estructura del proyecto

- `app/`: páginas y layout principal de la aplicación
- `components/`: componentes reutilizables del portafolio
- `data/`: contenidos de proyectos, servicios y certificaciones
- `public/`: recursos estáticos y activos del proyecto
- `lib/`: utilidades compartidas
- `types/`: definiciones de tipos TypeScript

## Contacto

Este portafolio es una carta de presentación profesional que busca transmitir mi estilo, técnica y atención a los detalles. Si te interesa trabajar conmigo, aquí encontrarás la información de contacto y el tono visual que mejor representa mi trabajo.

## Despliegue en Netlify

Este proyecto ya está listo para desplegarse en Netlify con el plugin oficial de Next.js.

- Comando de build: `npm run build`
- Carpeta de publicación: `.netlify/next`
- Plugin requerido: `@netlify/plugin-nextjs`

### Cómo desplegar paso a paso

1. Crea una cuenta en [Netlify](https://app.netlify.com/signup) si aún no tienes una.
2. En el panel de Netlify, selecciona "New site" y elige "Import from Git".
3. Conecta tu repositorio de GitHub y selecciona `Adanrleon/PortFolio`.
4. En los ajustes del deploy, usa:
   - Build command: `npm run build`
   - Publish directory: `.netlify/next`
5. Haz clic en "Deploy site" y espera a que Netlify complete el proceso.

### Nota

El archivo `netlify.toml` ya está incluido en el proyecto para facilitar la configuración y el despliegue con Next.js en Netlify.