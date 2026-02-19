<script setup>
import { ref, computed, onMounted } from 'vue'

/* =========================
   LISTA DE SERVICIOS
========================= */
const servicios = ref([
  { title: 'MUEBLES', description: 'Closet doble con tocador central', image: new URL('../assets/servicios/producto1.jpg', import.meta.url).href },
  { title: 'COCINAS', description: 'Cocina modular oscura con alacena superior', image: new URL('../assets/servicios/producto2.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet blanco minimalista con múltiples compartimientos', image: new URL('../assets/servicios/producto3.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet esquinero con escritorio integrado', image: new URL('../assets/servicios/producto4.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet blanco con puertas abatibles y cajoneras', image: new URL('../assets/servicios/producto5.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet blanco empotrado con cajoneras centrales', image: new URL('../assets/servicios/producto6.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet de tres puertas en melamina noga', image: new URL('../assets/servicios/producto7.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet moderno color ceniza', image: new URL('../assets/servicios/producto8.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet negro con vidrio reflectante', image: new URL('../assets/servicios/producto9.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet corredizo gris con espacios simétricos', image: new URL('../assets/servicios/producto10.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet roble claro con cajoneras y espacio colgante', image: new URL('../assets/servicios/producto11.jpg', import.meta.url).href },
  { title: 'COCINAS', description: 'Cocina empotrada en melamina gris con mesón negro', image: new URL('../assets/servicios/producto12.jpg', import.meta.url).href },
  { title: 'COCINAS', description: 'Cocina empotrada en melamina wengue', image: new URL('../assets/servicios/producto13.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Vestidor amplio con diseño en L', image: new URL('../assets/servicios/producto14.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Vestidor modular con zapatera', image: new URL('../assets/servicios/producto15.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet moderno color wengue con cajoneras', image: new URL('../assets/servicios/producto16.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet corredizo gris oscuro moderno', image: new URL('../assets/servicios/producto17.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Mueble auxiliar con estantería e iluminación LED', image: new URL('../assets/servicios/producto18.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet blanco con divisiones y cajones', image: new URL('../assets/servicios/producto19.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Vestidor moderno en melamina caramelo con iluminación', image: new URL('../assets/servicios/producto20.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet corredizo madera y vidrio', image: new URL('../assets/servicios/producto21.jpg', import.meta.url).href },
  { title: 'MUEBLES', description: 'Closet esquinero oscuro', image: new URL('../assets/servicios/producto22.jpg', import.meta.url).href },
])

/* =========================
   PAGINACIÓN
========================= */
const currentPage = ref(1)
const pageSize = 8
const totalPages = computed(() => Math.ceil(servicios.value.length / pageSize))
const pagedServicios = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return servicios.value.slice(start, end)
})

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) currentPage.value = page
}

/* =========================
   MODAL LIGHTBOX
========================= */
const showModal = ref(false)
const selectedServicio = ref({})

const openModal = (servicio) => {
  selectedServicio.value = servicio
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

/* =========================
   ANIMACIÓN SCROLL
========================= */
const animateElements = ref([])
onMounted(() => {
  animateElements.value = document.querySelectorAll('.animate-on-scroll')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-slide-in')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.2 }
  )
  animateElements.value.forEach((el) => observer.observe(el))
})
</script>

<template>
  <section class="w-full bg-[#0F0F0F] py-24">

    <!-- TÍTULO -->
    <div class="max-w-6xl mx-auto px-6 text-center mb-16">
      <h1 class="text-4xl md:text-5xl font-title text-[#C6A75E] mb-4">Nuestros Servicios</h1>
      <p class="text-lg text-gray-400 max-w-2xl mx-auto">
        Descubre cómo podemos ayudarte a transformar tus espacios con diseño y funcionalidad.
      </p>
    </div>

    <!-- GRID DE CARDS -->
    <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      <div
        v-for="(servicio, index) in pagedServicios"
        :key="index"
        class="relative bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform transition hover:scale-105 cursor-pointer animate-on-scroll opacity-0"
        @click="openModal(servicio)"
      >
        <img
          :src="servicio.image"
          :alt="servicio.title"
          class="w-full h-48 object-cover"
          loading="lazy"
        />

        <!-- OVERLAY DINÁMICO -->
        <div
          class="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition flex flex-col justify-center items-center text-center p-4"
        >
          <h3 class="text-xl font-semibold text-[#C6A75E] mb-2">{{ servicio.title }}</h3>
          <p class="text-gray-300 text-sm">{{ servicio.description }}</p>
        </div>
      </div>
    </div>

    <!-- PAGINACIÓN -->
    <div class="mt-12 flex justify-center items-center gap-4">
      <button
        class="px-4 py-2 bg-neutral-800 text-white rounded hover:bg-[#C6A75E] transition"
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
      >
        Anterior
      </button>

      <button
        v-for="page in totalPages"
        :key="page"
        class="px-4 py-2 rounded transition"
        :class="page === currentPage ? 'bg-[#C6A75E] text-black' : 'bg-neutral-800 text-white hover:bg-[#C6A75E] hover:text-black'"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>

      <button
        class="px-4 py-2 bg-neutral-800 text-white rounded hover:bg-[#C6A75E] transition"
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
      >
        Siguiente
      </button>
    </div>

    <!-- MODAL LIGHTBOX -->
    <transition name="fade">
      <div
        v-if="showModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-auto"
      >
        <div class="relative max-w-4xl w-full bg-[#0F0F0F] rounded-2xl shadow-2xl">
          <!-- CERRAR -->
          <button
            @click="closeModal"
            class="absolute top-4 right-4 text-white text-3xl font-bold hover:text-[#C6A75E] z-50"
          >
            &times;
          </button>

          <!-- IMAGEN -->
          <img
            :src="selectedServicio.image"
            :alt="selectedServicio.title"
            class="w-full max-h-[80vh] object-contain"
          />

          <!-- TEXTO -->
          <div class="p-6 text-center">
            <h3 class="text-2xl font-semibold text-[#C6A75E] mb-2">
              {{ selectedServicio.title }}
            </h3>
            <p class="text-gray-400">
              {{ selectedServicio.description }}
            </p>
          </div>
        </div>
      </div>
    </transition>

  </section>
</template>

<style>
/* TRANSICIÓN MODAL */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ANIMACIÓN SCROLL */
.animate-on-scroll {
  transform: translateY(20px);
  opacity: 0;
  transition: all 0.7s ease-out;
}
.fade-slide-in {
  transform: translateY(0);
  opacity: 1;
}
</style>
