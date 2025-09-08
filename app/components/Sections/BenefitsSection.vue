<template>
  <section id="beneficios" class="py-20 bg-gray-50">
    <UContainer>
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          ¿Por qué elegir Scoobyy Gym?
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Descubre las razones por las que somos la mejor opción para tu transformación física
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div 
          v-for="benefit in benefits" 
          :key="benefit.title"
          class="card-hover bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <UIcon :name="benefit.icon" class="w-8 h-8 text-blue-600" />
          </div>
          
          <h3 class="text-xl font-semibold text-gray-900 mb-3">
            {{ benefit.title }}
          </h3>
          
          <p class="text-gray-600 leading-relaxed">
            {{ benefit.description }}
          </p>
        </div>
      </div>

      <!-- Trust Bar -->
      <div class="mt-16 bg-white py-8 rounded-xl shadow-sm border border-gray-100">
        <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
          <div class="flex items-center">
            <UIcon name="i-heroicons-shield-check" class="w-5 h-5 text-green-500 mr-2" />
            Sin permanencia forzosa
          </div>
          <div class="flex items-center">
            <UIcon name="i-heroicons-clock" class="w-5 h-5 text-blue-500 mr-2" />
            Horarios flexibles
          </div>
          <div class="flex items-center">
            <UIcon name="i-heroicons-user-group" class="w-5 h-5 text-purple-500 mr-2" />
            Atención personalizada
          </div>
          <div class="flex items-center">
            <UIcon name="i-heroicons-trophy" class="w-5 h-5 text-yellow-500 mr-2" />
            30 años de experiencia
          </div>
        </div>
        <p class="text-center text-gray-500 mt-4 text-sm">
          Únete a cientos de personas que ya han transformado su vida con nosotros
        </p>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
interface Benefit {
  title: string
  description: string
  icon: string
}

const benefits: Benefit[] = [
  {
    title: 'Atención Personalizada',
    description: 'Sin clases grupales. Cada rutina está diseñada específicamente para tus objetivos y nivel de condición física.',
    icon: 'i-heroicons-user'
  },
  {
    title: 'Equipo Completo',
    description: 'Mancuernas, barras, máquinas cardiovasculares y todo lo que necesitas para un entrenamiento completo.',
    icon: 'i-heroicons-wrench-screwdriver'
  },
  {
    title: 'Horarios Flexibles',
    description: 'Abierto de lunes a sábado con horarios amplios que se adaptan a tu rutina diaria.',
    icon: 'i-heroicons-clock'
  },
  {
    title: '30 Años de Experiencia',
    description: 'Tres décadas perfeccionando métodos de entrenamiento y ayudando a personas a alcanzar sus metas.',
    icon: 'i-heroicons-trophy'
  }
]
</script>
