<script setup>
import { ref, onMounted } from 'vue'
import Cursor from './components/Cursor.vue'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const isTouchDevice = ref(false)

onMounted(() => {
  isTouchDevice.value =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
})
</script>

<template>
  <div class="min-h-screen flex flex-col 
              bg-gradient-to-b from-[#111111] via-[#0D0D0D] to-[#000000] 
              text-[#F5F5F5] 
              font-['Inter',sans-serif]">

    <Cursor v-if="!isTouchDevice" />

    <Header />
    
    <!-- Sin padding aquí -->
    <main class="flex-grow">
      <router-view />
    </main>

    <Footer />
  </div>
</template>
