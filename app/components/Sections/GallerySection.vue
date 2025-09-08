<template>
  <section class="py-20 bg-gray-50">
    <UContainer>
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Conoce nuestras instalaciones
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Un espacio moderno y completamente equipado para tu entrenamiento
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div 
          v-for="(image, index) in galleryImages" 
          :key="index"
          class="gallery-item card-hover cursor-pointer rounded-lg overflow-hidden"
          @click="openLightbox(index)"
        >
          <img 
            :src="image.thumbnail" 
            :alt="image.alt"
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div class="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
            <UIcon 
              name="i-heroicons-magnifying-glass-plus" 
              class="w-8 h-8 text-white opacity-0 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <UModal v-model="isLightboxOpen" class="max-w-5xl">
        <UCard class="overflow-hidden">
          <template #header>
            <div class="flex justify-between items-center">
              <h3 class="text-lg font-semibold">{{ currentImage?.alt }}</h3>
              <UButton
                variant="ghost"
                color="neutral"
                size="sm"
                @click="isLightboxOpen = false"
              >
                <UIcon name="i-heroicons-x-mark" class="w-5 h-5" />
              </UButton>
            </div>
          </template>

          <div class="relative">
            <img 
              :src="currentImage?.full" 
              :alt="currentImage?.alt"
              class="w-full h-auto max-h-[70vh] object-contain"
            />
            
            <!-- Navigation buttons -->
            <UButton
              v-if="currentImageIndex > 0"
              variant="solid"
              color="primary"
              size="sm"
              class="absolute left-4 top-1/2 transform -translate-y-1/2"
              @click="previousImage"
            >
              <UIcon name="i-heroicons-chevron-left" class="w-5 h-5" />
            </UButton>
            
            <UButton
              v-if="currentImageIndex < galleryImages.length - 1"
              variant="solid"
              color="primary"
              size="sm"
              class="absolute right-4 top-1/2 transform -translate-y-1/2"
              @click="nextImage"
            >
              <UIcon name="i-heroicons-chevron-right" class="w-5 h-5" />
            </UButton>
          </div>

          <template #footer>
            <div class="flex justify-center space-x-2">
              <div 
                v-for="(_, index) in galleryImages" 
                :key="index"
                class="w-2 h-2 rounded-full transition-colors cursor-pointer"
                :class="index === currentImageIndex ? 'bg-blue-600' : 'bg-gray-300'"
                @click="goToImage(index)"
              />
            </div>
          </template>
        </UCard>
      </UModal>

      <!-- Additional Info -->
      <div class="mt-16 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <UIcon name="i-heroicons-building-office" class="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h4 class="font-semibold text-gray-900">500m² de espacio</h4>
            <p class="text-sm text-gray-600">Amplias instalaciones</p>
          </div>
          <div>
            <UIcon name="i-heroicons-wrench-screwdriver" class="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h4 class="font-semibold text-gray-900">Equipo moderno</h4>
            <p class="text-sm text-gray-600">Tecnología de punta</p>
          </div>
          <div>
            <UIcon name="i-heroicons-shield-check" class="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h4 class="font-semibold text-gray-900">Ambiente seguro</h4>
            <p class="text-sm text-gray-600">Protocolos de higiene</p>
          </div>
          <div>
            <UIcon name="i-heroicons-sun" class="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <h4 class="font-semibold text-gray-900">Iluminación natural</h4>
            <p class="text-sm text-gray-600">Espacios luminosos</p>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
interface GalleryImage {
  thumbnail: string
  full: string
  alt: string
}

const isLightboxOpen = ref(false)
const currentImageIndex = ref(0)

const galleryImages: GalleryImage[] = [
  {
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop',
    alt: 'Área de pesas - Equipamiento completo para entrenamiento de fuerza'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&h=800&fit=crop',
    alt: 'Zona cardiovascular - Máquinas modernas para cardio'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
    alt: 'Área funcional - Espacio para entrenamiento funcional'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1200&h=800&fit=crop',
    alt: 'Vestidores - Espacios cómodos y limpios'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1571388208497-71bedc66e932?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1571388208497-71bedc66e932?w=1200&h=800&fit=crop',
    alt: 'Recepción - Ambiente acogedor y profesional'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=1200&h=800&fit=crop',
    alt: 'Zona de estiramiento - Área dedicada para calentamiento'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&h=800&fit=crop',
    alt: 'Estacionamiento - Amplio y seguro'
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop',
    full: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&h=800&fit=crop',
    alt: 'Vista general - Instalaciones modernas y espaciosas'
  }
]

const currentImage = computed(() => galleryImages[currentImageIndex.value])

const openLightbox = (index: number) => {
  currentImageIndex.value = index
  isLightboxOpen.value = true
}

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  }
}

const nextImage = () => {
  if (currentImageIndex.value < galleryImages.length - 1) {
    currentImageIndex.value++
  }
}

const goToImage = (index: number) => {
  currentImageIndex.value = index
}

// Keyboard navigation
onMounted(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if (!isLightboxOpen.value) return
    
    if (e.key === 'ArrowLeft') {
      previousImage()
    } else if (e.key === 'ArrowRight') {
      nextImage()
    } else if (e.key === 'Escape') {
      isLightboxOpen.value = false
    }
  }
  
  document.addEventListener('keydown', handleKeydown)
  
  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })
})
</script>
