<template>
  <section id="planes" class="py-20 bg-gray-50">
    <UContainer>
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Planes que se adaptan a ti
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Elige el plan que mejor se ajuste a tus objetivos y presupuesto. Sin permanencia forzosa.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <UCard 
          v-for="plan in plans" 
          :key="plan.name"
          class="relative card-hover"
          :class="{ 'ring-2 ring-blue-500 scale-105': plan.featured }"
        >
          <!-- Featured Badge -->
          <UBadge 
            v-if="plan.featured"
            color="primary"
            variant="solid"
            class="absolute -top-3 left-1/2 transform -translate-x-1/2"
          >
            Más Popular
          </UBadge>

          <template #header>
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UIcon :name="plan.icon" class="w-8 h-8 text-blue-600" />
              </div>
              <h3 class="text-2xl font-bold text-gray-900">{{ plan.name }}</h3>
              <p class="text-gray-600 mt-2">{{ plan.description }}</p>
            </div>
          </template>

          <div class="text-center space-y-6">
            <!-- Price -->
            <div>
              <span class="text-4xl font-bold text-gray-900">${{ plan.price }}</span>
              <span class="text-gray-600">{{ plan.period }}</span>
            </div>

            <!-- Features -->
            <ul class="space-y-3">
              <li 
                v-for="feature in plan.features" 
                :key="feature"
                class="flex items-center"
              >
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">{{ feature }}</span>
              </li>
            </ul>

            <!-- CTA Button -->
            <UButton 
              :variant="plan.featured ? 'solid' : 'outline'"
              :color="plan.featured ? 'primary' : 'neutral'"
              size="lg"
              class="w-full"
              @click="selectPlan(plan)"
            >
              {{ plan.ctaText }}
            </UButton>

            <!-- Additional Info -->
            <p class="text-sm text-gray-500">
              {{ plan.additionalInfo }}
            </p>
          </div>
        </UCard>
      </div>

      <!-- Guarantee Section -->
      <div class="mt-16 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div class="text-center">
          <UIcon name="i-heroicons-shield-check" class="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h3 class="text-xl font-semibold text-gray-900 mb-2">
            Garantía de satisfacción
          </h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Si no estás completamente satisfecho con tu plan en los primeros 30 días, 
            te devolvemos tu dinero sin preguntas.
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
interface Plan {
  name: string
  description: string
  price: number
  period: string
  icon: string
  features: string[]
  ctaText: string
  additionalInfo: string
  featured?: boolean
}

const plans: Plan[] = [
  {
    name: 'Básico',
    description: 'Perfecto para comenzar tu transformación',
    price: 800,
    period: '/mes',
    icon: 'i-heroicons-user',
    features: [
      'Acceso completo al gimnasio',
      'Rutina personalizada inicial',
      'Seguimiento básico de progreso',
      'Horarios flexibles',
      'Sin permanencia'
    ],
    ctaText: 'Empezar ahora',
    additionalInfo: 'Ideal para principiantes'
  },
  {
    name: 'Premium',
    description: 'La opción más completa para resultados óptimos',
    price: 1200,
    period: '/mes',
    icon: 'i-heroicons-star',
    features: [
      'Todo lo del plan Básico',
      'Entrenamiento personalizado 2x/semana',
      'Asesoría nutricional básica',
      'Seguimiento semanal de progreso',
      'Acceso a clases especiales',
      'Plan de nutrición básico'
    ],
    ctaText: 'Elegir Premium',
    additionalInfo: 'Resultados garantizados en 3 meses',
    featured: true
  },
  {
    name: 'VIP',
    description: 'Experiencia premium con atención exclusiva',
    price: 2000,
    period: '/mes',
    icon: 'i-heroicons-trophy',
    features: [
      'Todo lo del plan Premium',
      'Entrenador personal exclusivo',
      'Asesoría nutricional completa',
      'Análisis corporal mensual',
      'Suplementación personalizada',
      'Acceso 24/7',
      'Sesiones de recuperación'
    ],
    ctaText: 'Experiencia VIP',
    additionalInfo: 'Limitado a 20 miembros'
  }
]

const selectPlan = (plan: Plan) => {
  // Scroll to contact form with selected plan
  const element = document.querySelector('#contacto')
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start' 
    })
  }
  
  // Could emit event or store selected plan
  console.log('Plan seleccionado:', plan.name)
}
</script>
