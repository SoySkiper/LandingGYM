<template>
  <section class="py-20 bg-white">
    <UContainer class="max-w-4xl">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Preguntas frecuentes
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Resolvemos las dudas más comunes sobre nuestros servicios y métodos de entrenamiento
        </p>
      </div>

      <div class="space-y-4">
        <div 
          v-for="(faq, index) in faqItems" 
          :key="index"
          class="border border-gray-200 rounded-lg overflow-hidden"
        >
          <button
            class="w-full p-6 text-left bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
            @click="toggleFAQ(index)"
          >
            <span class="font-semibold text-gray-900">{{ faq.label }}</span>
            <UIcon 
              :name="openFAQs.includes(index) ? 'i-heroicons-minus' : 'i-heroicons-plus'"
              class="w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ml-4"
            />
          </button>
          
          <div 
            v-show="openFAQs.includes(index)"
            class="px-6 pb-6 text-gray-600 leading-relaxed bg-gray-50"
          >
            <p v-html="faq.content"></p>
          </div>
        </div>
      </div>

      <!-- Still have questions? -->
      <div class="mt-16 bg-blue-50 p-8 rounded-xl text-center">
        <h3 class="text-xl font-semibold text-gray-900 mb-4">
          ¿Aún tienes dudas?
        </h3>
        <p class="text-gray-600 mb-6">
          Nuestro equipo está aquí para ayudarte. Contáctanos y resolveremos todas tus preguntas.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <UButton 
            color="primary"
            size="lg"
            @click="openWhatsApp"
          >
            <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5 mr-2" />
            WhatsApp
          </UButton>
          <UButton 
            variant="outline"
            color="neutral"
            size="lg"
            @click="scrollToContact"
          >
            <UIcon name="i-heroicons-envelope" class="w-5 h-5 mr-2" />
            Formulario de contacto
          </UButton>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
interface FAQItem {
  label: string
  content: string
  slot?: string
}

const openFAQs = ref<number[]>([])

const faqItems: FAQItem[] = [
  {
    label: '¿Necesito experiencia previa para entrenar aquí?',
    content: 'No es necesario tener experiencia previa. Nuestros entrenadores están capacitados para trabajar con personas de todos los niveles, desde principiantes hasta atletas avanzados. Diseñamos rutinas personalizadas según tu nivel actual de condición física.'
  },
  {
    label: '¿Qué incluye la membresía básica?',
    content: 'La membresía básica incluye acceso completo al gimnasio durante los horarios de operación, rutina personalizada inicial, seguimiento básico de progreso y acceso a todos los equipos. No incluye entrenamiento personal uno a uno.'
  },
  {
    label: '¿Cuáles son los horarios de operación?',
    content: 'Estamos abiertos de <strong>lunes a sábado de 6:00 AM a 10:00 PM</strong>. Los domingos permanecemos cerrados para mantenimiento de equipos. Los miembros VIP tienen acceso 24/7 con sistema de acceso digital.'
  },
  {
    label: '¿Ofrecen clases grupales?',
    content: 'No, nos especializamos en <strong>entrenamiento 100% personalizado</strong>. Creemos que cada persona tiene objetivos únicos que requieren atención individual. Esto nos permite obtener mejores resultados y prevenir lesiones.'
  },
  {
    label: '¿Tienen estacionamiento?',
    content: 'Sí, contamos con estacionamiento gratuito para nuestros miembros con espacios suficientes. El estacionamiento cuenta con vigilancia y está bien iluminado para tu seguridad.'
  },
  {
    label: '¿Qué medidas de seguridad e higiene manejan?',
    content: 'Implementamos protocolos estrictos de limpieza, desinfección de equipos después de cada uso, ventilación adecuada y mantenimiento preventivo constante. Todos nuestros entrenadores están certificados en primeros auxilios.'
  },
  {
    label: '¿Puedo pausar mi membresía?',
    content: 'Sí, ofrecemos opciones flexibles. Puedes pausar tu membresía por razones médicas, viajes largos o emergencias familiares. Solo necesitas notificarnos con 48 horas de anticipación y presentar la documentación correspondiente cuando aplique.'
  },
  {
    label: '¿Ofrecen asesoría nutricional?',
    content: 'Los planes Premium y VIP incluyen asesoría nutricional básica y completa respectivamente. Para el plan básico, ofrecemos consultas nutricionales por separado con nuestros especialistas certificados.'
  },
  {
    label: '¿Cómo funcionan las rutinas personalizadas?',
    content: 'Cada miembro recibe una evaluación inicial donde analizamos su condición física actual, objetivos, limitaciones y preferencias. Con esta información diseñamos una rutina específica que se actualiza cada 4-6 semanas según tu progreso.'
  },
  {
    label: '¿Qué pasa si no veo resultados?',
    content: 'Ofrecemos una <strong>garantía de satisfacción de 30 días</strong>. Si sigues tu rutina personalizada y nuestras recomendaciones nutricionales y no ves progreso, trabajaremos contigo para ajustar el plan o te devolvemos tu inversión.'
  }
]

const toggleFAQ = (index: number) => {
  const currentIndex = openFAQs.value.indexOf(index)
  if (currentIndex > -1) {
    openFAQs.value.splice(currentIndex, 1)
  } else {
    openFAQs.value.push(index)
  }
}

const openWhatsApp = () => {
  const message = 'Hola! Tengo algunas preguntas sobre las membresías y servicios del gimnasio. ¿Podrían ayudarme?'
  const whatsappUrl = `https://wa.me/5551234567?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank')
}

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
