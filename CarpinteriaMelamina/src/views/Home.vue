<template>
  <section class="w-full bg-[#0F0F0F] pb-20"> <Carrusel />

    <div class="text-center mt-16 px-6 max-w-6xl mx-auto"> <h1 class="text-6xl md:text-8xl font-title tracking-wider text-[#C6A75E] leading-tight">
        Wood Sabbath
      </h1>
      
      <p class="mt-6 text-2xl md:text-4xl text-gray-200 font-light">
        Artesanía Moderna en Cada Detalle
      </p>

      <p class="mt-8 max-w-4xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed">
        Diseñamos y fabricamos mobiliario en melamina con precisión, elegancia y atención absoluta a cada detalle.
      </p>

      <div class="mt-12 flex justify-center gap-6 flex-wrap">
        <RouterLink
          to="/contacto"
          class="bg-[#C6A75E] hover:bg-[#E8C878] text-black px-10 py-4 rounded-md transition duration-300 text-lg font-medium"
        >
          Solicitar Cotización
        </RouterLink>
        <RouterLink
          to="/proyectos"
          class="border border-[#C6A75E] text-[#C6A75E] hover:bg-[#C6A75E] hover:text-black px-10 py-4 rounded-md transition duration-300 text-lg font-medium"
        >
          Ver Proyectos
        </RouterLink>
      </div>
    </div>

    <div class="mt-20">
       <ProyectosDestacados />
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Carrusel from '../components/carrusel.vue'
import ProyectosDestacados from '../components/ProyectosDestacados.vue'
</script>
