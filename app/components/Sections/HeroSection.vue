<template>
  <section id="inicio" class="hero-bg min-h-screen flex items-center">
    <UContainer class="py-20">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Hero Content -->
        <div class="text-white space-y-6">
          <h1 class="text-4xl md:text-6xl font-bold leading-tight">
            Tu mejor versión
            <span class="text-blue-400">empieza hoy</span>
          </h1>
          
          <p class="text-xl md:text-2xl text-gray-300 leading-relaxed">
            30 años transformando vidas en CDMX. Sin clases grupales, 
            <strong class="text-white">atención 100% personalizada</strong> 
            para que alcances tus objetivos.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <UButton
              size="lg"
              class="btn-primary text-lg px-8 py-4"
              @click="scrollToSection('#contacto')"
            >
              <UIcon name="i-heroicons-rocket-launch" class="w-5 h-5 mr-2" />
              Rutina Gratuita
            </UButton>
            
            <UButton
              variant="outline"
              size="lg"
              color="neutral"
              class="text-white border-white hover:bg-white hover:text-gray-900 text-lg px-8 py-4"
              @click="scrollToSection('#planes')"
            >
              <UIcon name="i-heroicons-eye" class="w-5 h-5 mr-2" />
              Ver Planes
            </UButton>
          </div>

          <!-- Trust Indicators -->
          <div class="flex flex-wrap items-center gap-6 pt-8">
            <div class="flex items-center text-yellow-400">
              <div class="flex">
                <UIcon 
                  v-for="star in 5" 
                  :key="star" 
                  name="i-heroicons-star-solid" 
                  class="w-5 h-5" 
                />
              </div>
              <span class="ml-2 text-white font-semibold">4.5/5</span>
            </div>
            <div class="text-gray-300">
              <span class="font-semibold text-white">62</span> reseñas
            </div>
            <div class="text-gray-300">
              <span class="font-semibold text-white">30</span> años de experiencia
            </div>
          </div>
        </div>

        <!-- Hero Image/Video -->
        <div class="relative">
          <div class="aspect-video bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl overflow-hidden shadow-2xl">
            <div class="flex items-center justify-center h-full text-white">
              <div class="text-center">
                <UIcon name="i-heroicons-play-circle" class="w-20 h-20 mx-auto mb-4 opacity-80" />
                <p class="text-lg font-medium">Conoce nuestras instalaciones</p>
              </div>
            </div>
          </div>
          
          <!-- Floating Stats -->
          <div class="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
            <div class="flex items-center space-x-3">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <UIcon name="i-heroicons-users" class="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900">500+</p>
                <p class="text-sm text-gray-600">Miembros activos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
const scrollToSection = (sectionId: string) => {
  const element = document.querySelector(sectionId)
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start' 
    })
  }
}
</script>
