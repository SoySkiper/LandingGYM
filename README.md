# Landing GYM - Scoobyy Gym

Una landing page moderna y escalable para un gimnasio construida con Nuxt 3, Nuxt UI Pro y Tailwind CSS.

## 🏗️ Arquitectura del Proyecto

### Estructura de Componentes

```
app/
├── components/
│   ├── Layout/
│   │   ├── AppHeader.vue          # Header con navegación responsiva
│   │   └── AppFooter.vue          # Footer con enlaces e información
│   ├── Sections/
│   │   ├── HeroSection.vue        # Sección principal con CTA
│   │   ├── BenefitsSection.vue    # Beneficios del gimnasio
│   │   ├── TestimonialsSection.vue # Testimonios de clientes
│   │   ├── PlansSection.vue       # Planes de membresía
│   │   ├── CoachesSection.vue     # Información de entrenadores
│   │   ├── GallerySection.vue     # Galería de instalaciones
│   │   ├── ContactSection.vue     # Formulario de contacto/lead magnet
│   │   └── FAQSection.vue         # Preguntas frecuentes
│   └── UI/
│       └── AppAlert.vue           # Componente de alerta reutilizable
├── composables/
│   ├── useScrollTo.ts             # Utilidad para navegación smooth
│   └── useAnalytics.ts            # Tracking de eventos
├── layouts/
│   └── default.vue                # Layout principal de la aplicación
├── pages/
│   ├── index.vue                  # Página principal (landing)
│   └── about.vue                  # Página about (existente)
└── assets/
    └── css/
        └── main.css               # Estilos globales y Tailwind
```

## 🎨 Tecnologías Utilizadas

- **Nuxt 3**: Framework Vue.js full-stack
- **Nuxt UI Pro**: Componentes UI profesionales
- **Tailwind CSS**: Framework CSS utility-first
- **TypeScript**: Tipado estático
- **Headless UI**: Componentes accesibles
- **Zod**: Validación de esquemas
- **Google Fonts**: Fuente Inter

## 🚀 Características

### Arquitectura Escalable
- **Componentes modulares**: Cada sección es un componente independiente
- **Layout system**: Sistema de layouts de Nuxt
- **Composables**: Lógica reutilizable
- **TypeScript**: Tipado fuerte para mayor mantenibilidad

### SEO Optimizado
- **Meta tags**: Configuración completa de SEO
- **Structured Data**: JSON-LD para motores de búsqueda
- **Open Graph**: Optimizado para redes sociales
- **Performance**: Carga optimizada de componentes

### UX/UI Moderna
- **Diseño responsivo**: Mobile-first approach
- **Animaciones**: Transiciones suaves con Tailwind
- **Componentes accesibles**: ARIA labels y navegación por teclado
- **Loading states**: Estados de carga para mejor UX

### Funcionalidades Avanzadas
- **Formulario de contacto**: Validación con Zod
- **Galería interactiva**: Lightbox con navegación
- **FAQ accordion**: Preguntas frecuentes expandibles
- **Analytics**: Tracking de conversiones
- **WhatsApp integration**: Botones de contacto directo

## 📱 Secciones de la Landing

1. **Hero Section**: Propuesta de valor principal con CTAs
2. **Benefits Section**: Beneficios únicos del gimnasio
3. **Testimonials**: Prueba social con testimonios reales
4. **Plans Section**: Planes de membresía con pricing
5. **Coaches Section**: Presentación del equipo de entrenadores
6. **Gallery**: Showcase de las instalaciones
7. **Contact Form**: Lead magnet con rutina gratuita
8. **FAQ**: Respuestas a preguntas comunes

## 🛠️ Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview

# Generar sitio estático
npm run generate
```

## 🔧 Configuración

### Nuxt Config
- Módulos configurados: `@nuxt/ui-pro`, `@nuxtjs/tailwindcss`, `@nuxt/image`
- Meta tags y SEO por defecto
- Font Awesome icons
- Tailwind CSS integrado

### Personalización

#### Colores y Temas
Los colores principales se pueden cambiar en `tailwind.config.js` o usando las variables CSS de Nuxt UI Pro.

#### Contenido
- Textos: Editar directamente en cada componente
- Imágenes: Cambiar URLs en los arrays de datos
- Formularios: Configurar endpoints en `ContactSection.vue`

#### Analytics
Configurar los IDs de tracking en `useAnalytics.ts`:
- Google Analytics
- Facebook Pixel
- Conversions tracking

## 📊 Performance y Optimización

- **Code Splitting**: Componentes cargados bajo demanda
- **Image Optimization**: Nuxt Image para lazy loading
- **CSS Purging**: Tailwind elimina CSS no utilizado
- **Bundle Optimization**: Nuxt optimiza automáticamente

## 🔄 Escalabilidad

### Agregar Nuevas Secciones
1. Crear componente en `components/Sections/`
2. Importar en `pages/index.vue`
3. Agregar navegación en `AppHeader.vue`

### Internacionalización
- Preparado para agregar `@nuxtjs/i18n`
- Estructura de componentes compatible

### CMS Integration
- Fácil integración con Strapi, Contentful, etc.
- Props preparados para contenido dinámico

## 📝 Notas de Implementación

### Formulario de Contacto
- Validación client-side con Zod
- Estados de loading y error
- Modal de confirmación
- Integración con WhatsApp

### Galería
- Lightbox personalizado
- Navegación por teclado
- Lazy loading de imágenes
- Responsive design

### FAQ
- Accordion funcional
- Múltiples items pueden estar abiertos
- Smooth animations

## 🚀 Próximos Pasos

1. **Backend Integration**: Conectar formularios con API
2. **CMS**: Agregar content management
3. **A/B Testing**: Implementar variantes de componentes
4. **PWA**: Convertir en Progressive Web App
5. **Dashboard**: Panel de administración para contenido

## 📄 Licencia

Este proyecto está construido como una demo educativa. Personaliza y utiliza según tus necesidades.
