<template>
  <section id="testimonios" class="py-20 bg-white">
    <UContainer>
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Lo que dicen nuestros miembros
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Historias reales de transformación que te inspirarán a comenzar tu propio cambio
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <UCard 
          v-for="testimonial in testimonials" 
          :key="testimonial.name"
          class="testimonial-card card-hover"
        >
          <template #header>
            <div class="flex items-center space-x-4">
              <UAvatar 
                :src="testimonial.avatar" 
                :alt="testimonial.name"
                size="lg"
              />
              <div>
                <h4 class="font-semibold text-gray-900">{{ testimonial.name }}</h4>
                <p class="text-sm text-gray-600">{{ testimonial.role }}</p>
              </div>
            </div>
          </template>

          <div class="space-y-4">
            <!-- Rating -->
            <div class="flex text-yellow-400">
              <UIcon 
                v-for="star in testimonial.rating" 
                :key="star" 
                name="i-heroicons-star-solid" 
                class="w-4 h-4" 
              />
            </div>

            <!-- Testimonial Text -->
            <blockquote class="text-gray-700 italic leading-relaxed">
              "{{ testimonial.quote }}"
            </blockquote>

            <!-- Results -->
            <div class="flex flex-wrap gap-2">
              <UBadge 
                v-for="result in testimonial.results" 
                :key="result"
                variant="soft" 
                color="primary"
                size="xs"
              >
                {{ result }}
              </UBadge>
            </div>
          </div>
        </UCard>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-12">
        <p class="text-lg text-gray-600 mb-6">
          ¿Listo para escribir tu propia historia de éxito?
        </p>
        <UButton 
          size="lg" 
          class="btn-primary"
          @click="scrollToContact"
        >
          <UIcon name="i-heroicons-rocket-launch" class="w-5 h-5 mr-2" />
          Comenzar mi transformación
        </UButton>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
interface Testimonial {
  name: string
  role: string
  avatar: string
  quote: string
  rating: number
  results: string[]
}

const testimonials: Testimonial[] = [
  {
    name: 'María González',
    role: 'Ejecutiva',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=150&h=150&fit=crop&crop=face',
    quote: 'En 6 meses perdí 15 kilos y gané una confianza que no tenía. El equipo es increíble y siempre están ahí para motivarte.',
    rating: 5,
    results: ['-15 kg', '+Confianza', 'Mejor salud']
  },
  {
    name: 'Carlos Mendoza',
    role: 'Ingeniero',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    quote: 'Después de años de sedentarismo, aquí encontré la motivación que necesitaba. Los entrenadores conocen su trabajo.',
    rating: 5,
    results: ['+Masa muscular', 'Mejor postura', 'Más energía']
  },
  {
    name: 'Ana López',
    role: 'Doctora',
    avatar: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?w=150&h=150&fit=crop&crop=face',
    quote: 'Como médico, puedo decir que este gimnasio entiende la importancia del ejercicio personalizado. Excelente atención.',
    rating: 5,
    results: ['Mejor condición', 'Menos estrés', 'Rutina saludable']
  },
  {
    name: 'Roberto Silva',
    role: 'Empresario',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    quote: 'Los horarios flexibles me permiten entrenar sin afectar mi trabajo. He mejorado mi rendimiento en todos los aspectos.',
    rating: 5,
    results: ['+Productividad', 'Mejor sueño', 'Más disciplina']
  },
  {
    name: 'Laura Martín',
    role: 'Estudiante',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    quote: 'Empecé como principiante total y ahora el ejercicio es parte esencial de mi vida. El ambiente es muy motivador.',
    rating: 5,
    results: ['Principiante a avanzada', '+Resistencia', 'Hábitos saludables']
  },
  {
    name: 'Diego Ramírez',
    role: 'Contador',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    quote: 'La atención personalizada marca la diferencia. Cada ejercicio está pensado para mis objetivos específicos.',
    rating: 5,
    results: ['Rutina personalizada', '+Fuerza', 'Mejor técnica']
  }
]

const scrollToContact = () => {
  const element = document.querySelector('#contacto')
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start' 
    })
  }
}
</script>
