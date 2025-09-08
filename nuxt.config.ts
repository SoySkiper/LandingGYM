// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/image', 
    '@nuxt/ui',
    '@nuxt/ui-pro',
  ],
  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Scoobyy Gym - Tu mejor versión empieza hoy',
      meta: [
        { name: 'description', content: 'Gimnasio en CDMX con atención personalizada, sin clases grupales. Planes flexibles, equipo completo y 30 años de experiencia. ⭐ 4.5/5 - 62 reseñas' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css' }
      ]
    }
  }
})