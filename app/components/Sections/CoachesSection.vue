<template>
  <section id="entrenadores" class="py-20 bg-white">
    <UContainer>
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Conoce a nuestros entrenadores
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Profesionales certificados con años de experiencia listos para ayudarte a alcanzar tus objetivos
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <UCard 
          v-for="coach in coaches" 
          :key="coach.name"
          class="card-hover text-center"
        >
          <template #header>
            <div class="relative">
              <UAvatar 
                :src="coach.image" 
                :alt="coach.name"
                size="2xl"
                class="mx-auto mb-4"
              />
              <UBadge 
                v-if="coach.available"
                color="primary"
                variant="solid"
                class="absolute top-0 right-1/2 transform translate-x-1/2"
              >
                Disponible
              </UBadge>
            </div>
          </template>

          <div class="space-y-4">
            <div>
              <h3 class="text-xl font-semibold text-gray-900">{{ coach.name }}</h3>
              <p class="text-blue-600 font-medium">{{ coach.specialty }}</p>
            </div>

            <p class="text-gray-600 text-sm leading-relaxed">
              {{ coach.bio }}
            </p>

            <!-- Certifications -->
            <div class="space-y-2">
              <p class="text-sm font-medium text-gray-900">Certificaciones:</p>
              <div class="flex flex-wrap gap-1 justify-center">
                <UBadge 
                  v-for="cert in coach.certifications" 
                  :key="cert"
                  variant="soft"
                  color="neutral"
                  size="xs"
                >
                  {{ cert }}
                </UBadge>
              </div>
            </div>

            <!-- Schedule -->
            <div class="space-y-2">
              <p class="text-sm font-medium text-gray-900">Horarios disponibles:</p>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div 
                  v-for="schedule in coach.schedule" 
                  :key="schedule.day"
                  class="bg-gray-50 p-2 rounded"
                >
                  <div class="font-medium">{{ schedule.day }}</div>
                  <div class="text-gray-600">{{ schedule.hours }}</div>
                </div>
              </div>
            </div>

            <!-- Contact Button -->
            <UButton 
              variant="outline"
              color="primary"
              size="sm"
              class="w-full"
              @click="contactCoach(coach)"
            >
              <UIcon name="i-heroicons-chat-bubble-left-right" class="w-4 h-4 mr-2" />
              Contactar
            </UButton>
          </div>
        </UCard>
      </div>

      <!-- Additional Info -->
      <div class="mt-16 bg-blue-50 p-8 rounded-xl">
        <div class="text-center">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">
            Entrenamiento personalizado garantizado
          </h3>
          <p class="text-gray-600 max-w-3xl mx-auto mb-6">
            Todos nuestros entrenadores cuentan con certificaciones internacionales y 
            experiencia comprobada. Tu éxito es nuestro compromiso.
          </p>
          <div class="flex flex-wrap justify-center gap-8 text-sm">
            <div class="flex items-center">
              <UIcon name="i-heroicons-academic-cap" class="w-5 h-5 text-blue-600 mr-2" />
              Certificados ACSM/NASM
            </div>
            <div class="flex items-center">
              <UIcon name="i-heroicons-heart" class="w-5 h-5 text-red-500 mr-2" />
              Primeros auxilios
            </div>
            <div class="flex items-center">
              <UIcon name="i-heroicons-chart-bar" class="w-5 h-5 text-green-500 mr-2" />
              Seguimiento personalizado
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
interface Schedule {
  day: string
  hours: string
}

interface Coach {
  name: string
  specialty: string
  bio: string
  image: string
  certifications: string[]
  schedule: Schedule[]
  available: boolean
}

const coaches: Coach[] = [
  {
    name: 'Marco Rivera',
    specialty: 'Fuerza y Acondicionamiento',
    bio: '8 años de experiencia entrenando atletas y personas que buscan mejorar su condición física general.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=face',
    certifications: ['NASM-CPT', 'CSCS', 'Nutrición Deportiva'],
    schedule: [
      { day: 'Lun-Mié', hours: '6:00-14:00' },
      { day: 'Vie', hours: '6:00-12:00' }
    ],
    available: true
  },
  {
    name: 'Ana Sofía García',
    specialty: 'Pérdida de Peso y Tonificación',
    bio: 'Especialista en transformación corporal femenina con enfoque integral en nutrición y ejercicio.',
    image: 'https://images.unsplash.com/photo-1594824947000-dce1ad366ef5?w=200&h=200&fit=crop&crop=face',
    certifications: ['ACSM-CPT', 'Nutrición Clínica', 'Pilates'],
    schedule: [
      { day: 'Mar-Jue', hours: '7:00-15:00' },
      { day: 'Sáb', hours: '8:00-14:00' }
    ],
    available: true
  },
  {
    name: 'Carlos Mendoza',
    specialty: 'Rehabilitación y Adulto Mayor',
    bio: 'Fisioterapeuta con especialización en ejercicio terapéutico y entrenamiento para adultos mayores.',
    image: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=200&h=200&fit=crop&crop=face',
    certifications: ['Fisioterapia', 'ACSM-CEP', 'Ejercicio Terapéutico'],
    schedule: [
      { day: 'Lun-Vie', hours: '14:00-20:00' },
      { day: 'Sáb', hours: '9:00-13:00' }
    ],
    available: false
  }
]

const contactCoach = (coach: Coach) => {
  // Here you would implement the contact functionality
  console.log('Contactando a:', coach.name)
  
  // Could open a modal, redirect to contact form, or open WhatsApp
  const message = `Hola, me interesa entrenar con ${coach.name} (${coach.specialty}). ¿Podrían darme más información?`
  const whatsappUrl = `https://wa.me/5551234567?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank')
}
</script>
