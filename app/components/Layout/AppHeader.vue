<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <UContainer>
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink to="/" class="text-2xl font-bold text-gray-900">
            <UIcon name="i-heroicons-fire" class="w-8 h-8 text-blue-600 inline-block mr-2" />
            Scoobyy Gym
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex space-x-8">
          <NuxtLink 
            v-for="item in navigation" 
            :key="item.to"
            :to="item.to" 
            class="nav-link"
            :class="{ 'text-blue-600': $route.hash === item.to }"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <UButton
          variant="ghost"
          color="neutral"
          size="sm"
          class="md:hidden"
          @click="isMenuOpen = !isMenuOpen"
        >
          <UIcon :name="isMenuOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'" class="w-6 h-6" />
        </UButton>
      </div>

      <!-- Mobile Navigation -->
      <div v-show="isMenuOpen" class="md:hidden">
        <div class="py-4 space-y-2">
          <NuxtLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            class="block py-2 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
            @click="isMenuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>
    </UContainer>
  </header>
</template>

<script setup lang="ts">
interface NavigationItem {
  label: string
  to: string
}

const isMenuOpen = ref(false)

const navigation: NavigationItem[] = [
  { label: 'Inicio', to: '#inicio' },
  { label: 'Beneficios', to: '#beneficios' },
  { label: 'Testimonios', to: '#testimonios' },
  { label: 'Planes', to: '#planes' },
  { label: 'Entrenadores', to: '#entrenadores' },
  { label: 'Contacto', to: '#contacto' }
]

// Close mobile menu when clicking outside
onMounted(() => {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (!target.closest('header')) {
      isMenuOpen.value = false
    }
  })
})
</script>
