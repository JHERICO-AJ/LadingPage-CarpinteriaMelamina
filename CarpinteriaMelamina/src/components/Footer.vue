<template>
  <footer class="relative text-[#E5E5E5] pt-20 pb-12 px-6 md:px-12 overflow-hidden">

    <!-- Fondo degradado diagonal -->
    <div class="absolute inset-0 
                bg-gradient-to-br from-[#0D0D0D] via-[#141414] to-[#1B140F]">
    </div>

    <!-- Línea dorada superior -->
    <div class="absolute top-0 left-0 w-full h-[2px] 
                bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent 
                opacity-70">
    </div>

    <!-- Glow sutil -->
    <div class="absolute inset-0 opacity-5 pointer-events-none
                bg-[radial-gradient(circle_at_bottom,rgba(198,167,94,0.4),transparent_60%)]">
    </div>

    <div class="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-14">

      <!-- Logo -->
      <div class="flex flex-col gap-5">
        <RouterLink to="/" class="flex items-center gap-3 group">
          <img :src="logo" alt="Wood Sabbath Logo" class="h-12 w-auto object-contain" />
          <span class="text-2xl font-title text-[#C6A75E] 
                       group-hover:text-[#E8C878]
                       group-hover:drop-shadow-[0_0_8px_rgba(198,167,94,0.6)]
                       transition duration-500">
            Wood Sabbath
          </span>
        </RouterLink>

        <p class="text-sm text-[#BFBFBF] leading-relaxed">
          Artesanía moderna aplicada al diseño de mobiliario en melamina,
          donde cada detalle refleja precisión y elegancia.
        </p>

      </div>

      <!-- Contacto -->
      <div>
        <h3 class="font-title text-xl text-[#C6A75E] mb-6 transition duration-300">
          Contacto
        </h3>

        <ul class="space-y-4 text-sm">

          <li>
            <a href="https://www.google.com/maps?q=Av.+J.+Manuel+Villa+Vicencio+317,+Cochabamba,+Bolivia"
              target="_blank" class="hover:text-[#E8C878] transition duration-300">
              📍 Av. J. Manuel Villa Vicencio 317, Cochabamba
            </a>
          </li>

          <li>
            <a href="tel:+59170000000" class="hover:text-[#E8C878] transition duration-300">
              📞 +591 700 00000
            </a>
          </li>

          <li>
            <a href="mailto:info@woodsabbath.com" class="hover:text-[#E8C878] transition duration-300">
              ✉️ info@woodsabbath.com
            </a>
          </li>

        </ul>
      </div>

      <!-- Información -->
      <div>
        <h3 class="font-title text-xl text-[#C6A75E] mb-6 transition duration-300">
          Información
        </h3>

        <ul class="space-y-4 text-sm">

          <li>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Av.+J.+Manuel+Villa+Vicencio+317,+Cochabamba,+Bolivia"
              target="_blank" class="hover:text-[#E8C878] transition duration-300">
              Dónde encontrarnos
            </a>
          </li>

          <li>
            <a href="https://www.carpinteriamiaje.com/preguntas-frecuentes.html" target="_blank"
              class="hover:text-[#E8C878] transition duration-300">
              Preguntas frecuentes
            </a>
          </li>

        </ul>
      </div>

      <!-- Redes -->
      <div class="flex flex-col justify-between">

        <div>
          <h3 class="font-title text-xl text-[#C6A75E] mb-6">
            Síguenos
          </h3>

          <div class="flex gap-6 items-center">

            <a href="https://www.facebook.com/tupagina" target="_blank"
              class="group transition duration-300 hover:scale-110">
              <img :src="facebook" alt="Facebook" class="h-6 w-6 group-hover:drop-shadow-[0_0_8px_#C6A75E]" />
            </a>

            <a href="https://www.instagram.com/tupagina" target="_blank"
              class="group transition duration-300 hover:scale-110">
              <img :src="instagram" alt="Instagram" class="h-6 w-6 group-hover:drop-shadow-[0_0_8px_#C6A75E]" />
            </a>

            <a href="https://wa.me/59170000000" target="_blank" class="group transition duration-300 hover:scale-110">
              <img :src="whatsapp" alt="WhatsApp" class="h-6 w-6 group-hover:drop-shadow-[0_0_8px_#C6A75E]" />
            </a>

            <a href="https://www.tiktok.com/@tupagina" target="_blank"
              class="group transition duration-300 hover:scale-110">
              <img :src="tiktok" alt="TikTok" class="h-6 w-6 group-hover:drop-shadow-[0_0_8px_#C6A75E]" />
            </a>

            <a href="mailto:info@woodsabbath.com" class="group transition duration-300 hover:scale-110">
              <img :src="gmail" alt="Gmail" class="h-6 w-6 group-hover:drop-shadow-[0_0_8px_#C6A75E]" />
            </a>

          </div>
        </div>

        <!-- Línea inferior -->
        <div class="mt-12 h-[1px] w-full 
                    bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent 
                    opacity-40">
        </div>

        <div class="text-xs text-[#777777] mt-6">
          © {{ year }} Wood Sabbath. Todos los derechos reservados.
        </div>

      </div>

    </div>
  </footer>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import logo from '../assets/logo/wood_sabbath.png'

import facebook from '../assets/iconos/facebook.svg'
import instagram from '../assets/iconos/instagram.svg'
import whatsapp from '../assets/iconos/whatsapp.svg'
import tiktok from '../assets/iconos/tiktok.svg'
import gmail from '../assets/iconos/gmail.svg'


const year = new Date().getFullYear()
</script>
