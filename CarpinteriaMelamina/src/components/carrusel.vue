<template>
  <section
    class="relative w-full h-[60vh] md:h-[80vh] lg:h-[90vh] overflow-hidden"
    @mouseenter="pause"
    @mouseleave="resume"
    @touchstart="handleTouchStart"
    @touchend="handleTouchEnd"
  >
    <!-- Slides -->
    <div
      class="flex h-full transition-transform duration-700 ease-in-out"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="w-full flex-shrink-0 h-full relative"
      >
        <img
          :src="slide"
          alt="Imagen carrusel"
          class="w-full h-full object-contain"
        />
      </div>
    </div>

    <!-- Flechas -->
    <button
      @click="prevSlide"
      class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-[#C6A75E] text-white w-10 h-10 rounded-full flex items-center justify-center transition"
    >
      ‹
    </button>

    <button
      @click="nextSlide"
      class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-[#C6A75E] text-white w-10 h-10 rounded-full flex items-center justify-center transition"
    >
      ›
    </button>

    <!-- Indicadores -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
      <button
        v-for="(_, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        class="h-2 rounded-full transition-all duration-300"
        :class="currentIndex === index ? 'w-8 bg-[#C6A75E]' : 'w-2 bg-white/40'"
      ></button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Aquí agregas tus imágenes dinámicamente
const slides = [
  new URL('../assets/imagenesHome/carrusel/BANNER1.png', import.meta.url).href,
  new URL('../assets/imagenesHome/carrusel/BANNER2.png', import.meta.url).href,
  new URL('../assets/imagenesHome/carrusel/BANNER3.png', import.meta.url).href,
  new URL('../assets/imagenesHome/carrusel/BANNER4.png', import.meta.url).href
]

const currentIndex = ref(0)
let interval = null

// Funciones de navegación
const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.length
}

const prevSlide = () => {
  currentIndex.value =
    (currentIndex.value - 1 + slides.length) % slides.length
}

const goToSlide = (index) => {
  currentIndex.value = index
}

// Hover pause
const pause = () => clearInterval(interval)
const resume = () => interval = setInterval(nextSlide, 3000)

// Swipe móvil
let touchStartX = 0
let touchEndX = 0

const handleTouchStart = (e) => {
  touchStartX = e.changedTouches[0].screenX
}

const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].screenX
  if (touchEndX < touchStartX - 50) nextSlide()
  if (touchEndX > touchStartX + 50) prevSlide()
}

// Autoplay inicial
onMounted(() => {
  interval = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>
