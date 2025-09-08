<template>
  <footer class="bg-gray-900 text-white py-12">
    <UContainer>
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Company Info -->
        <div>
          <h3 class="text-xl font-bold mb-4 flex items-center">
            <UIcon name="i-heroicons-fire" class="w-6 h-6 text-blue-500 mr-2" />
            Scoobyy Gym
          </h3>
          <p class="text-gray-400 mb-4">
            30 años transformando vidas en CDMX. Tu mejor versión empieza hoy.
          </p>
          <div class="flex space-x-4">
            <UButton
              v-for="social in socialLinks"
              :key="social.name"
              variant="ghost"
              color="neutral"
              size="sm"
              :to="social.href"
              external
              class="text-gray-400 hover:text-white"
            >
              <UIcon :name="social.icon" class="w-5 h-5" />
            </UButton>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.label">
              <NuxtLink 
                :to="link.to" 
                class="text-gray-400 hover:text-white transition-colors"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Contacto</h4>
          <div class="space-y-3">
            <div class="flex items-center text-gray-400">
              <UIcon name="i-heroicons-map-pin" class="w-5 h-5 mr-3 text-blue-500" />
              <span class="text-sm">CDMX, México</span>
            </div>
            <div class="flex items-center text-gray-400">
              <UIcon name="i-heroicons-phone" class="w-5 h-5 mr-3 text-blue-500" />
              <span class="text-sm">+52 55 1234 5678</span>
            </div>
            <div class="flex items-center text-gray-400">
              <UIcon name="i-heroicons-envelope" class="w-5 h-5 mr-3 text-blue-500" />
              <span class="text-sm">info@scoobyygy m.com</span>
            </div>
            <div class="flex items-center text-gray-400">
              <UIcon name="i-heroicons-clock" class="w-5 h-5 mr-3 text-blue-500" />
              <span class="text-sm">Lun-Sáb: 6:00 - 22:00</span>
            </div>
          </div>
        </div>
      </div>

      <hr class="my-8 border-gray-700" />

      <div class="text-center text-gray-400">
        <p>Hecho con ❤️ en CDMX © {{ currentYear }} Scoobyy Gym. Todos los derechos reservados.</p>
      </div>
    </UContainer>
  </footer>
</template>

<script setup lang="ts">
interface SocialLink {
  name: string
  href: string
  icon: string
}

interface QuickLink {
  label: string
  to: string
}

const currentYear = new Date().getFullYear()

const socialLinks: SocialLink[] = [
  { name: 'Facebook', href: 'https://facebook.com', icon: 'i-heroicons-globe-alt' },
  { name: 'Instagram', href: 'https://instagram.com', icon: 'i-heroicons-camera' },
  { name: 'WhatsApp', href: 'https://wa.me/5551234567', icon: 'i-heroicons-chat-bubble-left-right' }
]

const quickLinks: QuickLink[] = [
  { label: 'Inicio', to: '#inicio' },
  { label: 'Planes', to: '#planes' },
  { label: 'Testimonios', to: '#testimonios' },
  { label: 'Contacto', to: '#contacto' }
]
</script>
