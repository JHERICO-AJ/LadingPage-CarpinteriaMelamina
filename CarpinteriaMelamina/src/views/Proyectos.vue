<template>
  <section class="pt-28 md:pt-32 px-6 pb-24 max-w-7xl mx-auto">

    <!-- TÍTULO Y SUBTÍTULO -->
    <div class="text-center mb-16">
      <h1 class="text-5xl md:text-6xl font-title text-[#C6A75E] font-bold mb-4">
        Proyectos
      </h1>
      <p class="text-gray-400 text-lg max-w-2xl mx-auto">
        Descubre algunos de nuestros proyectos y personalizados.
      </p>
    </div>

    <!-- GRID DE PROYECTOS -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      <div
        v-for="(proyecto, index) in pagedProyectos"
        :key="index"
        ref="cards"
        class="card opacity-0 translate-y-10
               bg-[#1A1A1A]
               border border-[#C6A75E]/20
               hover:border-[#C6A75E]/40
               rounded-xl overflow-hidden
               shadow-lg hover:shadow-2xl
               hover:-translate-y-2
               transition-all duration-500 ease-out"
      >
        <div class="overflow-hidden cursor-pointer" @click="abrirImagen(index)">
          <img
            :src="proyecto.imagen"
            :alt="proyecto.titulo"
            loading="lazy"
            class="w-full h-64 md:h-72 object-cover transition-transform duration-700 ease-out hover:scale-110"
          />
        </div>
        <div class="p-6 text-center">
          <h3 class="text-xl font-title text-[#C6A75E] tracking-wide">
            {{ proyecto.titulo }}
          </h3>
          <p class="mt-3 text-gray-400 text-sm leading-relaxed">
            {{ proyecto.descripcion }}
          </p>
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

    <!-- MODAL DINÁMICO -->
    <transition name="fade">
      <div
        v-if="proyectoSeleccionado !== null"
        class="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 px-4"
        @click.self="cerrarImagen"
      >
        <div class="relative max-w-5xl w-full text-center">
          <!-- Botón cerrar -->
          <button
            @click="cerrarImagen"
            class="absolute top-4 right-4 text-white text-4xl hover:text-[#C6A75E] transition z-50"
          >
            ✕
          </button>

          <!-- Botón izquierda -->
          <button
            v-if="proyectoSeleccionado > 0"
            @click.stop="prevProyecto"
            class="absolute left-2 top-1/2 transform -translate-y-1/2 text-white text-4xl hover:text-[#C6A75E] transition z-50"
          >
            ‹
          </button>

          <!-- Botón derecha -->
          <button
            v-if="proyectoSeleccionado < proyectos.length - 1"
            @click.stop="nextProyecto"
            class="absolute right-2 top-1/2 transform -translate-y-1/2 text-white text-4xl hover:text-[#C6A75E] transition z-50"
          >
            ›
          </button>

          <!-- Imagen -->
          <img
            :src="proyectos[proyectoSeleccionado].imagen"
            class="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl mb-6 transition-transform duration-500 hover:scale-105"
          />

          <!-- Título y descripción -->
          <h3 class="text-2xl md:text-3xl font-title text-[#C6A75E]">
            {{ proyectos[proyectoSeleccionado].titulo }}
          </h3>
          <p class="mt-4 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {{ proyectos[proyectoSeleccionado].descripcion }}
          </p>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick, computed } from 'vue'

/* =========================
   PROYECTOS
========================= */
const proyectos = ref([
  { imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado1.png', import.meta.url).href, titulo: 'Mueble para TV', descripcion: 'MUEBLE PARA TV SUSPENDIDO EN MELAMINA BICOLOR CON REPISAS LATERALES DECORATIVAS.' },
  { imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado2.png', import.meta.url).href, titulo: 'Cocina Integrada', descripcion: 'COCINA MODERNA EN MELAMINA ROBLE CON BARRA DE GRANITO NEGRO Y NICHOS DECORATIVOS ILUMINADOS.' },
  { imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado3.png', import.meta.url).href, titulo: 'Closet', descripcion: 'CLÓSET MODERNO EN MELAMINA CON INTERIOR BLANCO, COMPARTIMIENTOS FUNCIONALES PARA ROPA, CALZADO Y ACCESORIOS.' },
  { imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado4.png', import.meta.url).href, titulo: 'Vestidor', descripcion: 'VESTIDOR EN MELAMINA ROBLE CLARO CON TOCADOR ILUMINADO Y AMPLIO ESPACIO DE ALMACENAMIENTO.' },
  { imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado5.png', import.meta.url).href, titulo: 'Closet', descripcion: 'CLÓSET MODULAR EN MELAMINA ROBLE CLARO CON ESTANTES Y BARRA COLGANTE INTEGRADA.' }
])

/* =========================
   MODAL CON NAVEGACIÓN
========================= */
const proyectoSeleccionado = ref(null)

const abrirImagen = (index) => {
  proyectoSeleccionado.value = index
}

const cerrarImagen = () => {
  proyectoSeleccionado.value = null
}

const nextProyecto = () => {
  if(proyectoSeleccionado.value < proyectos.value.length -1) proyectoSeleccionado.value++
}

const prevProyecto = () => {
  if(proyectoSeleccionado.value > 0) proyectoSeleccionado.value--
}

watch(proyectoSeleccionado, (val) => {
  document.body.style.overflow = val !== null ? 'hidden' : ''
})

const handleKey = (e) => {
  if (e.key === 'Escape') cerrarImagen()
  if (e.key === 'ArrowRight') nextProyecto()
  if (e.key === 'ArrowLeft') prevProyecto()
}

onMounted(() => window.addEventListener('keydown', handleKey))
onUnmounted(() => window.removeEventListener('keydown', handleKey))

/* =========================
   ANIMACIÓN SCROLL
========================= */
const cards = ref([])
onMounted(async () => {
  await nextTick()
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100','translate-y-0','transition-all','duration-700')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.2 }
  )
  cards.value.forEach((card) => card && observer.observe(card))
})

/* =========================
   PAGINACIÓN
========================= */
const currentPage = ref(1)
const pageSize = 6
const totalPages = computed(() => Math.ceil(proyectos.value.length / pageSize))
const pagedProyectos = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return proyectos.value.slice(start, start + pageSize)
})
const goToPage = (page) => { if(page>=1 && page<=totalPages.value) currentPage.value = page }
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
