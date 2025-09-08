<template>
  <section id="contacto" class="py-20 bg-blue-600">
    <UContainer class="max-w-4xl">
      <div class="text-center text-white mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Recibe tu rutina personalizada gratuita
        </h2>
        <p class="text-xl text-blue-100 max-w-2xl mx-auto">
          Déjanos tus datos y uno de nuestros entrenadores te contactará para diseñar 
          una rutina 100% personalizada según tus objetivos.
        </p>
      </div>

      <UCard class="shadow-2xl">
        <UForm 
          :schema="schema" 
          :state="state" 
          @submit="onSubmit"
          class="space-y-6"
        >
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Nombre completo -->
            <UFormGroup label="Nombre completo" name="nombre" required>
              <UInput 
                v-model="state.nombre" 
                placeholder="Tu nombre completo"
                size="lg"
              />
            </UFormGroup>

            <!-- WhatsApp -->
            <UFormGroup label="WhatsApp" name="whatsapp" required>
              <UInput 
                v-model="state.whatsapp" 
                placeholder="+52 55 1234 5678"
                size="lg"
              />
            </UFormGroup>
          </div>

          <!-- Email -->
          <UFormGroup label="Correo electrónico" name="email" required>
            <UInput 
              v-model="state.email" 
              type="email"
              placeholder="tu@email.com"
              size="lg"
            />
          </UFormGroup>

          <!-- Objetivo -->
          <UFormGroup label="¿Cuál es tu objetivo principal?" name="objetivo" required>
            <USelect 
              v-model="state.objetivo"
              :options="objetivos"
              placeholder="Selecciona tu objetivo"
              size="lg"
            />
          </UFormGroup>

          <!-- Horario preferido -->
          <UFormGroup label="Horario preferido para entrenar" name="horario" required>
            <USelect 
              v-model="state.horario"
              :options="horarios"
              placeholder="Selecciona tu horario"
              size="lg"
            />
          </UFormGroup>

          <!-- Política de privacidad -->
          <UFormGroup name="privacidad" required>
            <UCheckbox 
              v-model="state.privacidad" 
              :label="privacyLabel"
            />
          </UFormGroup>

          <!-- Submit Button -->
          <UButton 
            type="submit" 
            :loading="isSubmitting"
            :disabled="!isFormValid"
            size="lg"
            class="w-full btn-primary"
          >
            <UIcon v-if="!isSubmitting" name="i-heroicons-paper-airplane" class="w-5 h-5 mr-2" />
            {{ isSubmitting ? 'Enviando...' : 'Recibir rutina gratuita' }}
          </UButton>

          <!-- Trust indicators -->
          <div class="flex flex-wrap justify-center gap-4 pt-4 text-sm text-gray-600">
            <div class="flex items-center">
              <UIcon name="i-heroicons-shield-check" class="w-4 h-4 text-green-500 mr-1" />
              100% seguro
            </div>
            <div class="flex items-center">
              <UIcon name="i-heroicons-clock" class="w-4 h-4 text-blue-500 mr-1" />
              Respuesta en 24h
            </div>
            <div class="flex items-center">
              <UIcon name="i-heroicons-gift" class="w-4 h-4 text-purple-500 mr-1" />
              Completamente gratis
            </div>
          </div>
        </UForm>
      </UCard>

      <!-- Success Modal -->
      <UModal v-model="showSuccessModal">
        <UCard>
          <template #header>
            <div class="text-center">
              <UIcon name="i-heroicons-check-circle" class="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 class="text-xl font-semibold text-gray-900">¡Solicitud enviada!</h3>
            </div>
          </template>

          <div class="text-center space-y-4">
            <p class="text-gray-600">
              Gracias {{ state.nombre }}. Hemos recibido tu solicitud y uno de nuestros 
              entrenadores te contactará en las próximas 24 horas.
            </p>
            
            <div class="bg-blue-50 p-4 rounded-lg">
              <p class="text-sm text-blue-800">
                <strong>¿Tienes prisa?</strong> Contáctanos directo por WhatsApp
              </p>
              <UButton 
                color="primary"
                variant="outline"
                size="sm"
                class="mt-2"
                @click="openWhatsApp"
              >
                <UIcon name="i-heroicons-chat-bubble-left-right" class="w-4 h-4 mr-2" />
                WhatsApp directo
              </UButton>
            </div>
          </div>

          <template #footer>
            <div class="text-center">
              <UButton 
                color="primary"
                @click="showSuccessModal = false"
              >
                Cerrar
              </UButton>
            </div>
          </template>
        </UCard>
      </UModal>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { z } from 'zod'

// Form schema for validation
const schema = z.object({
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  whatsapp: z.string().min(10, 'Ingresa un número de WhatsApp válido'),
  email: z.string().email('Ingresa un email válido'),
  objetivo: z.string().min(1, 'Selecciona un objetivo'),
  horario: z.string().min(1, 'Selecciona un horario'),
  privacidad: z.boolean().refine(val => val, 'Debes aceptar la política de privacidad')
})

// Form state
const state = reactive({
  nombre: '',
  whatsapp: '',
  email: '',
  objetivo: '',
  horario: '',
  privacidad: false
})

// Form options
const objetivos = [
  { label: 'Perder peso', value: 'perder-peso' },
  { label: 'Ganar masa muscular', value: 'ganar-musculo' },
  { label: 'Mejorar condición física', value: 'condicion-fisica' },
  { label: 'Tonificar', value: 'tonificar' },
  { label: 'Rehabilitación', value: 'rehabilitacion' },
  { label: 'Mantenimiento', value: 'mantenimiento' }
]

const horarios = [
  { label: 'Mañana (6:00 - 12:00)', value: 'manana' },
  { label: 'Tarde (12:00 - 18:00)', value: 'tarde' },
  { label: 'Noche (18:00 - 22:00)', value: 'noche' },
  { label: 'Flexible', value: 'flexible' }
]

const privacyLabel = 'Acepto la política de privacidad y el tratamiento de mis datos personales'

// Form state
const isSubmitting = ref(false)
const showSuccessModal = ref(false)

// Computed
const isFormValid = computed(() => {
  try {
    schema.parse(state)
    return true
  } catch {
    return false
  }
})

// Methods
const onSubmit = async () => {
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
    // Handle error - could show an error toast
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
