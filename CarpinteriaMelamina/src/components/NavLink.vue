<template>
  <RouterLink 
    :to="to" 
    class="relative inline-block overflow-hidden group transition-all duration-300"
    :class="{ 'px-6 py-2 rounded-full': highlight }"
    :style="{ 
      backgroundColor: highlight ? '#C6A75E' : 'transparent' 
    }"
  >
    <span class="relative flex justify-center overflow-hidden">
      
      <span class="flex justify-center">
        <span
          v-for="(char, i) in text.split('')"
          :key="'normal-' + i"
          class="inline-block transform transition-transform duration-300 group-hover:-translate-y-full"
          :style="{
            transitionDelay: i * 50 + 'ms',
            /* Si hay highlight (fondo dorado), la letra es blanca. Si no, es gris. */
            color: highlight ? '#FFFFFF' : '#BFBFBF',
            fontFamily: 'Bebas Neue'
          }"
        >
          {{ char === ' ' ? '\u00A0' : char }}
        </span>
      </span>

      <span class="absolute left-0 top-0 flex justify-center w-full">
        <span
          v-for="(char, i) in text.split('')"
          :key="'hover-' + i"
          class="inline-block transform translate-y-full transition-transform duration-300 group-hover:translate-y-0"
          :style="{
            transitionDelay: i * 50 + 'ms',
            /* Mantenemos el blanco en hover si tiene fondo */
            color: highlight ? '#FFFFFF' : '#BFBFBF',
            fontFamily: 'Bebas Neue'
          }"
        >
          {{ char === ' ' ? '\u00A0' : char }}
        </span>
      </span>

    </span>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  text: { type: String, required: true },
  to: { type: String, required: true },
  highlight: { type: Boolean, default: false }
})
</script>