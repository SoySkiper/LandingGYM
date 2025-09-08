<template>
  <section id="contacto" class="py-20 bg-blue-600">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center text-white mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Recibe tu rutina personalizada gratuita
        </h2>
        <p class="text-xl text-blue-100 max-w-2xl mx-auto">
          Déjanos tus datos y uno de nuestros entrenadores te contactará para diseñar 
          una rutina 100% personalizada según tus objetivos.
        </p>
      </div>

      <div class="bg-white rounded-xl shadow-2xl p-8">
        <form 
          @submit.prevent="onSubmit"
          class="space-y-6"
        >
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Nombre completo -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo *
              </label>
              <input 
                v-model="state.nombre" 
                type="text"
                required
                placeholder="Tu nombre completo"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <!-- WhatsApp -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                WhatsApp *
              </label>
              <input 
                v-model="state.whatsapp" 
                type="tel"
                required
                placeholder="+52 55 1234 5678"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Correo electrónico *
            </label>
            <input 
              v-model="state.email" 
              type="email"
              required
              placeholder="tu@email.com"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <!-- Objetivo -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              ¿Cuál es tu objetivo principal? *
            </label>
            <select 
              v-model="state.objetivo"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Selecciona tu objetivo</option>
              <option value="perder-peso">Perder peso</option>
              <option value="ganar-musculo">Ganar masa muscular</option>
              <option value="condicion-fisica">Mejorar condición física</option>
              <option value="tonificar">Tonificar</option>
              <option value="rehabilitacion">Rehabilitación</option>
              <option value="mantenimiento">Mantenimiento</option>
            </select>
          </div>

          <!-- Horario preferido -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Horario preferido para entrenar *
            </label>
            <select 
              v-model="state.horario"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Selecciona tu horario</option>
              <option value="manana">Mañana (6:00 - 12:00)</option>
              <option value="tarde">Tarde (12:00 - 18:00)</option>
              <option value="noche">Noche (18:00 - 22:00)</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <!-- Política de privacidad -->
          <div class="flex items-start">
            <input 
              v-model="state.privacidad" 
              type="checkbox"
              id="privacidad"
              required
              class="mt-1 mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label for="privacidad" class="text-sm text-gray-600">
              Acepto la política de privacidad y el tratamiento de mis datos personales *
            </label>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit" 
            :disabled="!isFormValid || isSubmitting"
            class="w-full bg-gradient-to-br from-blue-500 to-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-800 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isSubmitting">Enviando...</span>
            <span v-else>🚀 Recibir rutina gratuita</span>
          </button>

          <!-- Trust indicators -->
          <div class="flex flex-wrap justify-center gap-4 pt-4 text-sm text-gray-600">
            <div class="flex items-center">
              <span class="text-green-500 mr-1">🛡️</span>
              100% seguro
            </div>
            <div class="flex items-center">
              <span class="text-blue-500 mr-1">⏰</span>
              Respuesta en 24h
            </div>
            <div class="flex items-center">
              <span class="text-purple-500 mr-1">🎁</span>
              Completamente gratis
            </div>
          </div>
        </form>
      </div>

      <!-- Success Modal -->
      <div 
        v-if="showSuccessModal" 
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="showSuccessModal = false"
      >
        <div class="bg-white rounded-xl p-8 max-w-md mx-4" @click.stop>
          <div class="text-center">
            <div class="text-6xl mb-4">✅</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-4">¡Solicitud enviada!</h3>
            <p class="text-gray-600 mb-6">
              Gracias {{ state.nombre }}. Hemos recibido tu solicitud y uno de nuestros 
              entrenadores te contactará en las próximas 24 horas.
            </p>
            
            <div class="bg-blue-50 p-4 rounded-lg mb-6">
              <p class="text-sm text-blue-800 mb-2">
                <strong>¿Tienes prisa?</strong> Contáctanos directo por WhatsApp
              </p>
              <button 
                @click="openWhatsApp"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
              >
                💬 WhatsApp directo
              </button>
            </div>

            <button 
              @click="showSuccessModal = false"
              class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Form state
const state = reactive({
  nombre: '',
  whatsapp: '',
  email: '',
  objetivo: '',
  horario: '',
  privacidad: false
})

// Form state
const isSubmitting = ref(false)
const showSuccessModal = ref(false)

// Computed
const isFormValid = computed(() => {
  return state.nombre.length >= 2 &&
         state.whatsapp.length >= 10 &&
         state.email.includes('@') &&
         state.objetivo &&
         state.horario &&
         state.privacidad
})

// Methods
const onSubmit = async () => {
  if (!isFormValid.value) return
  
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Here you would send the data to your backend
    console.log('Form submitted:', state)
    
    // Track conversion (Google Analytics, Facebook Pixel, etc.)
    if (typeof window !== 'undefined' && 'gtag' in window) {
      const gtag = (window as any).gtag
      gtag('event', 'conversion', {
        send_to: 'AW-XXXXXXXXX/XXXXXXXXX',
        value: 1200,
        currency: 'MXN'
      })
    }
    
    // Show success modal
    showSuccessModal.value = true
    
    // Reset form
    Object.assign(state, {
      nombre: '',
      whatsapp: '',
      email: '',
      objetivo: '',
      horario: '',
      privacidad: false
    })
    
  } catch (error) {
    console.error('Error submitting form:', error)
    alert('Hubo un error al enviar el formulario. Por favor intenta de nuevo.')
  } finally {
    isSubmitting.value = false
  }
}

const openWhatsApp = () => {
  const message = `Hola! Soy ${state.nombre}. Acabo de solicitar mi rutina personalizada y me gustaría hablar con un entrenador.`
  const whatsappUrl = `https://wa.me/5551234567?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank')
}
</script>
