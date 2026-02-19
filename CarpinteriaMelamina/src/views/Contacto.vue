<template>
  <section class="pt-28 md:pt-32 px-6 pb-24 max-w-7xl mx-auto">

    <!-- TÍTULO -->
    <div class="text-center mb-16">
      <h1 class="text-5xl md:text-6xl font-title text-[#C6A75E] font-bold mb-4">
        Contacto
      </h1>
      <p class="text-gray-400 text-lg max-w-2xl mx-auto">
        Para contactarnos puedes completar el siguiente formulario, enviar un correo a 
        <a href="mailto:info@woodsabbath.com" class="text-[#C6A75E] hover:text-[#E8C878]">info@woodsabbath.com</a> 
        o escribirnos al WhatsApp <a href="https://wa.me/59170000000" target="_blank" class="text-[#C6A75E] hover:text-[#E8C878]">+591 700 00000</a>.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">

      <!-- FORMULARIO -->
      <form @submit.prevent="enviarFormulario" class="bg-[#1A1A1A] p-8 rounded-xl shadow-lg">
        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-gray-300">Nombre</label>
          <input type="text" v-model="form.nombre" placeholder="Tu nombre" 
                 class="w-full px-4 py-3 rounded-lg bg-[#0F0F0F] border border-neutral-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C6A75E]" />
        </div>

        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-gray-300">Correo o número de contacto</label>
          <input type="text" v-model="form.contacto" placeholder="Ej: juan@gmail.com o 71788738" 
                 class="w-full px-4 py-3 rounded-lg bg-[#0F0F0F] border border-neutral-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C6A75E]" />
        </div>

        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-gray-300">Mensaje</label>
          <textarea v-model="form.mensaje" rows="5" placeholder="Escribe tu mensaje..." 
                    class="w-full px-4 py-3 rounded-lg bg-[#0F0F0F] border border-neutral-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C6A75E]"></textarea>
        </div>

        <button type="submit" 
                class="bg-[#C6A75E] text-black font-semibold px-6 py-3 rounded-lg hover:bg-[#E8C878] transition">
          Enviar
        </button>
      </form>

      <!-- MAPA + INFORMACIÓN -->
      <div class="space-y-8">
        <!-- Mapa -->
        <div class="rounded-xl overflow-hidden shadow-lg">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7654.123456789!2d-66.160000!3d-17.392000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f124567890abcd%3A0xabcdef1234567890!2sAv.+J.+Manuel+Villa+Vicencio+317%2C+Cochabamba!5e0!3m2!1ses-419!2sbo!4v1670000000000!5m2!1ses-419!2sbo" 
            class="w-full h-72 md:h-96 border-0" 
            allowfullscreen="" 
            loading="lazy"
          ></iframe>
        </div>

        <!-- Información de Tiendas -->
        <div class="bg-[#1A1A1A] p-6 rounded-xl shadow-lg space-y-4">
          <h3 class="font-title text-xl text-[#C6A75E]">Dónde Comprar</h3>
          <p class="text-gray-400">
            Encuentra nuestras tiendas y distribuidores.
          </p>

          <div class="space-y-2 text-gray-300">
            <div>
              <strong>Cochabamba</strong><br/>
              Av. J. Manuel Villa Vicencio 317
            </div>
            <div>
              <strong>Contacto:</strong> <a href="tel:+59170000000" class="text-[#C6A75E] hover:text-[#E8C878]">+591 700 00000</a>
            </div>
            <div>
              <strong>Email:</strong> <a href="mailto:info@woodsabbath.com" class="text-[#C6A75E] hover:text-[#E8C878]">info@woodsabbath.com</a>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  nombre: '',
  contacto: '',
  mensaje: ''
})

const enviarFormulario = () => {
  alert(`Mensaje enviado!\nNombre: ${form.nombre}\nContacto: ${form.contacto}\nMensaje: ${form.mensaje}`)
  // Aquí puedes agregar integración con email o API de envío
  form.nombre = ''
  form.contacto = ''
  form.mensaje = ''
}
</script>
