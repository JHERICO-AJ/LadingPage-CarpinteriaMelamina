<template>
  <section class="mt-20 px-6 pb-24 md:pb-32 max-w-7xl mx-auto">
    
    <!-- Título -->
    <h2 class="text-3xl md:text-4xl font-title text-[#C6A75E] mb-14 text-center">
      Proyectos Destacados
    </h2>

    <!-- GRID -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      
      <div
        v-for="(proyecto, index) in proyectos"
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
        <!-- Imagen -->
        <div
          class="overflow-hidden cursor-pointer"
          @click="abrirImagen(proyecto)"
        >
          <img
            :src="proyecto.imagen"
            :alt="proyecto.titulo"
            loading="lazy"
            class="w-full h-64 md:h-72 object-cover
                   transition-transform duration-700 ease-out
                   hover:scale-110"
          />
        </div>

        <!-- Contenido debajo -->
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

    <!-- ========================= -->
    <!-- MODAL -->
    <!-- ========================= -->
    <transition name="fade">
      <div
        v-if="proyectoSeleccionado"
        class="fixed inset-0 bg-black/90 backdrop-blur-sm
               flex items-center justify-center z-50 px-4"
        @click.self="cerrarImagen"
      >
        <div class="relative max-w-4xl w-full text-center">

          <!-- Botón cerrar -->
          <button
            @click="cerrarImagen"
            class="absolute -top-12 right-0 text-white text-4xl
                   hover:text-[#C6A75E] transition"
          >
            ✕
          </button>

          <!-- Imagen -->
          <img
            :src="proyectoSeleccionado.imagen"
            class="w-full max-h-[70vh] object-contain
                   rounded-xl shadow-2xl mb-6"
          />

          <!-- Texto debajo -->
          <h3 class="text-2xl md:text-3xl font-title text-[#C6A75E]">
            {{ proyectoSeleccionado.titulo }}
          </h3>

          <p class="mt-4 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {{ proyectoSeleccionado.descripcion }}
          </p>
        </div>
      </div>
    </transition>

  </section>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

const proyectoSeleccionado = ref(null)
const cards = ref([])

/* =========================
   MODAL
========================= */
const abrirImagen = (proyecto) => {
  proyectoSeleccionado.value = proyecto
}

const cerrarImagen = () => {
  proyectoSeleccionado.value = null
}

watch(proyectoSeleccionado, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

const handleKey = (e) => {
  if (e.key === 'Escape') cerrarImagen()
}

onMounted(() => {
  window.addEventListener('keydown', handleKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKey)
})

/* =========================
   ANIMACIÓN AL HACER SCROLL
========================= */
onMounted(async () => {
  await nextTick()

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(
            'opacity-100',
            'translate-y-0',
            'transition-all',
            'duration-700'
          )
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.2 }
  )

  cards.value.forEach((card) => {
    if (card) observer.observe(card)
  })
})

/* =========================
   DATA
========================= */
const proyectos = [
  {
    imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado1.png', import.meta.url).href,
    titulo: 'Mueble para TV',
    descripcion: 'MUEBLE PARA TV SUSPENDIDO EN MELAMINA BICOLOR CON REPISAS LATERALES DECORATIVAS.'
  },
  {
    imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado2.png', import.meta.url).href,
    titulo: 'Cocina Integrada',
    descripcion: 'COCINA MODERNA EN MELAMINA ROBLE CON BARRA DE GRANITO NEGRO Y NICHOS DECORATIVOS ILUMINADOS.'
  },
  {
    imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado3.png', import.meta.url).href,
    titulo: 'Closet',
    descripcion: 'CLÓSET MODERNO EN MELAMINA CON INTERIOR BLANCO, COMPARTIMIENTOS FUNCIONALES PARA ROPA, CALZADO Y ACCESORIOS.'
  },
  {
    imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado4.png', import.meta.url).href,
    titulo: 'Vestidor',
    descripcion: 'VESTIDOR EN MELAMINA ROBLE CLARO CON TOCADOR ILUMINADO Y AMPLIO ESPACIO DE ALMACENAMIENTO.'
  },
  {
    imagen: new URL('../assets/imagenesHome/proyectosDestacados/destacado5.png', import.meta.url).href,
    titulo: 'Closet',
    descripcion: 'CLÓSET MODULAR EN MELAMINA ROBLE CLARO CON ESTANTES Y BARRA COLGANTE INTEGRADA.'
  }
]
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
