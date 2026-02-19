<script setup>
import { ref } from "vue"

/* =========================
   IMÁGENES
========================= */
const heroImage = new URL(
  "../assets/imagenesNosotros/hero.jpg",
  import.meta.url
).href

const historiaImage = new URL(
  "../assets/imagenesNosotros/historia.jpg",
  import.meta.url
).href

const filosofiaImage = new URL(
  "../assets/imagenesNosotros/filosofia.jpg",
  import.meta.url
).href

/* =========================
   CONTENIDO DINÁMICO
========================= */
const hero = {
  title: "Wood Sabbath",
  subtitle: "Estudio de diseño y fabricación de mobiliario personalizado",
  description:
    "Creamos piezas que combinan carácter, funcionalidad y precisión artesanal."
}

const quienesSomos = {
  title: "Quiénes Somos",
  text: [
    "Wood Sabbath es un estudio especializado en diseño y fabricación de mobiliario a medida.",
    "Trabajamos cada proyecto con enfoque contemporáneo, precisión técnica y atención obsesiva al detalle.",
    "No fabricamos en serie. Diseñamos piezas que responden a necesidades reales y espacios reales."
  ]
}

const historia = {
  title: "Nuestra Historia",
  text: [
    "Wood Sabbath nace como un proyecto enfocado en elevar el estándar del mobiliario personalizado, combinando diseño moderno con procesos técnicos rigurosos.",
    "Con el tiempo, evolucionamos hacia un estudio donde cada proyecto se aborda desde la planificación estratégica hasta la instalación final, asegurando coherencia y calidad en cada detalle."
  ]
}

const filosofia = {
  title: "Nuestra Filosofía",
  text: [
    "El diseño debe ser funcional.",
    "La calidad no es un complemento, es el estándar.",
    "Cada proyecto es una pieza única."
  ]
}

const misionVision = ref([
  {
    title: "Misión",
    text: "Diseñar y fabricar mobiliario personalizado que combine estética contemporánea, funcionalidad y durabilidad, adaptado a las necesidades específicas de cada cliente."
  },
  {
    title: "Visión",
    text: "Convertirnos en un referente en diseño y fabricación de mobiliario a medida, destacando por innovación, precisión técnica y excelencia en cada proyecto."
  }
])

const valores = ref([
  { title: "Precisión", text: "Cada medida, cada unión y cada acabado son ejecutados con exactitud técnica." },
  { title: "Calidad", text: "Trabajamos con materiales seleccionados y procesos optimizados para garantizar durabilidad." },
  { title: "Diseño Funcional", text: "El diseño no solo debe verse bien, debe resolver necesidades reales." },
  { title: "Compromiso", text: "Acompañamos cada proyecto desde la idea hasta la instalación final." }
])

const proceso = ref([
  { step: "01", title: "Análisis y Diseño", text: "Estudiamos el espacio y desarrollamos propuestas personalizadas." },
  { step: "02", title: "Planificación Técnica", text: "Definimos materiales, medidas y detalles constructivos." },
  { step: "03", title: "Fabricación", text: "Producimos cada pieza con precisión y control de calidad." },
  { step: "04", title: "Instalación", text: "Entregamos e instalamos asegurando acabado y funcionalidad." }
])
</script>

<template>
  <section class="w-full">

    <!-- HERO -->
    <div class="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-16 text-center">
      <h1 class="text-3xl md:text-5xl font-light tracking-wide mb-6">
        {{ hero.title }}
      </h1>
      <p class="text-base md:text-lg text-neutral-400 mb-4">
        {{ hero.subtitle }}
      </p>
      <p class="max-w-2xl mx-auto text-neutral-500 text-sm md:text-base">
        {{ hero.description }}
      </p>
    </div>

    <!-- IMAGEN HERO -->
    <div class="max-w-6xl mx-auto px-6 md:px-12 pb-24">
      <div class="overflow-hidden rounded-2xl">
        <img
          :src="heroImage"
          alt="Wood Sabbath"
          class="w-full h-64 md:h-[450px] object-cover hover:scale-105 transition duration-700"
        />
      </div>
    </div>

    <!-- QUIÉNES SOMOS -->
    <div class="max-w-5xl mx-auto px-6 md:px-12 py-12 md:py-20 border-t border-neutral-800">
      <h2 class="text-2xl md:text-3xl font-light mb-10 text-center">
        {{ quienesSomos.title }}
      </h2>
      <div class="space-y-4 md:space-y-6 text-neutral-400 leading-relaxed text-sm md:text-base">
        <p v-for="(p, index) in quienesSomos.text" :key="index">
          {{ p }}
        </p>
      </div>
    </div>

    <!-- HISTORIA -->
    <div class="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-24 border-t border-neutral-800 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div>
        <h2 class="text-2xl md:text-3xl font-light mb-6 md:mb-8">
          {{ historia.title }}
        </h2>
        <div class="space-y-4 md:space-y-6 text-neutral-400 leading-relaxed text-sm md:text-base">
          <p v-for="(p, index) in historia.text" :key="index">
            {{ p }}
          </p>
        </div>
      </div>
      <div class="overflow-hidden rounded-2xl">
        <img
          :src="historiaImage"
          alt="Historia"
          class="w-full h-64 md:h-[400px] object-cover hover:scale-105 transition duration-700"
        />
      </div>
    </div>

    <!-- FILOSOFÍA -->
    <div class="relative py-24 md:py-32 border-t border-neutral-800 bg-cover bg-center" :style="{ backgroundImage: `url(${filosofiaImage})` }">
      <div class="absolute inset-0 bg-black/70"></div>
      <div class="relative max-w-4xl mx-auto px-6 md:px-12 text-center text-white">
        <h2 class="text-2xl md:text-3xl font-light mb-8 md:mb-12">
          {{ filosofia.title }}
        </h2>
        <div class="space-y-4 md:space-y-6 text-lg md:text-xl">
          <p v-for="(p, index) in filosofia.text" :key="index">
            {{ p }}
          </p>
        </div>
      </div>
    </div>

    <!-- MISIÓN Y VISIÓN -->
    <div class="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20 border-t border-neutral-800">
      <div class="grid md:grid-cols-2 gap-6 md:gap-12">
        <div v-for="(item, index) in misionVision" :key="index" class="space-y-4 md:space-y-6">
          <h3 class="text-xl md:text-2xl font-light">{{ item.title }}</h3>
          <p class="text-neutral-400 leading-relaxed text-sm md:text-base">{{ item.text }}</p>
        </div>
      </div>
    </div>

    <!-- VALORES -->
    <div class="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20 border-t border-neutral-800">
      <h2 class="text-2xl md:text-3xl font-light mb-12 md:mb-16 text-center">Valores</h2>
      <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
        <div v-for="(valor, index) in valores" :key="index" class="p-4 md:p-6 border border-neutral-800 rounded-xl hover:border-neutral-600 transition">
          <h4 class="text-lg mb-2 md:mb-4">{{ valor.title }}</h4>
          <p class="text-sm md:text-base text-neutral-400 leading-relaxed">{{ valor.text }}</p>
        </div>
      </div>
    </div>

    <!-- PROCESO -->
    <div class="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20 border-t border-neutral-800">
      <h2 class="text-2xl md:text-3xl font-light mb-12 md:mb-16 text-center">Nuestro Proceso</h2>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-10 text-center">
        <div v-for="(item, index) in proceso" :key="index" class="space-y-2 md:space-y-4">
          <div class="text-3xl md:text-4xl font-thin text-neutral-500">{{ item.step }}</div>
          <h4 class="text-lg md:text-xl">{{ item.title }}</h4>
          <p class="text-sm md:text-base text-neutral-400 leading-relaxed">{{ item.text }}</p>
        </div>
      </div>
    </div>

    <!-- CIERRE -->
    <div class="max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-24 text-center border-t border-neutral-800">
      <p class="text-lg md:text-xl text-neutral-300">Diseñamos para durar.</p>
      <p class="text-lg md:text-xl text-neutral-500 mt-2">Fabricamos con intención.</p>
    </div>

  </section>
</template>
