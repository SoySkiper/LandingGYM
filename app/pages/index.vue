<template>
  <div>
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- Benefits Section -->
    <BenefitsSection />
    
    <!-- Testimonials Section -->
    <TestimonialsSection />
    
    <!-- Plans Section -->
    <PlansSection />
    
    <!-- Coaches Section -->
    <CoachesSection />
    
    <!-- Gallery Section -->
    <GallerySection />
    
    <!-- Contact/Lead Magnet Section -->
    <ContactSectionSimple />
    
    <!-- FAQ Section -->
    <FAQSection />
  </div>
</template>

<script setup lang="ts">
// SEO Meta tags
useSeoMeta({
  title: 'Scoobyy Gym - Tu mejor versión empieza hoy',
  ogTitle: 'Scoobyy Gym - Tu mejor versión empieza hoy',
  description: 'Gimnasio en CDMX con atención personalizada, sin clases grupales. Planes flexibles, equipo completo y 30 años de experiencia. ⭐ 4.5/5 - 62 reseñas',
  ogDescription: 'Gimnasio en CDMX con atención personalizada, sin clases grupales. Planes flexibles, equipo completo y 30 años de experiencia. ⭐ 4.5/5 - 62 reseñas',
  ogImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop',
  twitterCard: 'summary_large_image',
  keywords: 'gimnasio, CDMX, entrenamiento personalizado, fitness, pesas, cardio, rutinas personalizadas'
})

// JSON-LD Structured Data for SEO
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'Scoobyy Gym',
        description: 'Gimnasio especializado en entrenamiento personalizado en Ciudad de México',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ciudad de México',
          addressCountry: 'México'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 19.4326,
          longitude: -99.1332
        },
        telephone: '+52 55 1234 5678',
        openingHours: 'Mo-Sa 06:00-22:00',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: 4.5,
          reviewCount: 62
        }
      })
    }
  ]
})
</script>
