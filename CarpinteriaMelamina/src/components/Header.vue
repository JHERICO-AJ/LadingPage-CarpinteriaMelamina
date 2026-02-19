<template>
  <header class="fixed w-full top-0 left-0 z-50 bg-[#111111] px-6 md:px-12 py-1 flex items-center justify-between">
    <RouterLink to="/" class="flex items-center">
      <img :src="logo" alt="Carpintería Melamina Logo" class="h-16 w-auto object-contain" />
    </RouterLink>

    <nav class="hidden md:flex items-center space-x-10">
      <NavLink text="Inicio" to="/" />
      <NavLink text="Nosotros" to="/nosotros" />
      <NavLink text="Servicios" to="/servicios" />
      <NavLink text="Proyectos" to="/proyectos" />
      <NavLink text="Contacto" to="/contacto" :highlight="true" />
    </nav>

    <button @click="isOpen = !isOpen" class="md:hidden flex flex-col justify-between w-6 h-5 cursor-pointer relative z-[60]">
      <span
        class="block w-full h-[2px] transition-all duration-300 origin-center"
        :class="isOpen ? 'rotate-45 translate-y-[9px] bg-white' : 'bg-[#C6A75E]'"
      ></span>
      <span
        class="block w-full h-[2px] transition-all duration-300"
        :class="isOpen ? 'opacity-0' : 'bg-[#C6A75E]'"
      ></span>
      <span
        class="block w-full h-[2px] transition-all duration-300 origin-center"
        :class="isOpen ? '-rotate-45 -translate-y-[9px] bg-white' : 'bg-[#C6A75E]'"
      ></span>
    </button>

    <div v-if="isOpen" class="absolute top-full left-0 w-full bg-[#111111] flex flex-col items-center space-y-6 py-6 md:hidden shadow-xl border-b border-[#C6A75E]/10">
      <NavLink text="Inicio" to="/" @click="isOpen = false" />
      <NavLink text="Nosotros" to="/nosotros" @click="isOpen = false" />
      <NavLink text="Servicios" to="/servicios" @click="isOpen = false" />
      <NavLink text="Proyectos" to="/proyectos" @click="isOpen = false" />
      <NavLink text="Contacto" to="/contacto" :highlight="true" @click="isOpen = false" />
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import NavLink from './NavLink.vue';
import logo from '../assets/logo/wood_sabbath.png';

const isOpen = ref(false);
</script>
