<template>
  <div
    ref="cursor"
    class="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] transition-opacity duration-300"
  ></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const cursor = ref(null)

let mouseX = 0
let mouseY = 0
let currentX = 0
let currentY = 0
let animationFrame

// Movimiento suave con retraso (lerp real)
const animate = () => {
  const speed = 0.15

  currentX += (mouseX - currentX) * speed
  currentY += (mouseY - currentY) * speed

  if (cursor.value) {
    cursor.value.style.transform =
      `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`
  }

  animationFrame = requestAnimationFrame(animate)
}

const moveCursor = (e) => {
  mouseX = e.clientX
  mouseY = e.clientY

  checkViewport()
}

// Detecta si el mouse está fuera del viewport
const checkViewport = () => {
  if (
    mouseX <= 0 ||
    mouseY <= 0 ||
    mouseX >= window.innerWidth ||
    mouseY >= window.innerHeight
  ) {
    fadeOut()
  } else {
    fadeIn()
  }
}

const fadeOut = () => {
  if (cursor.value) {
    cursor.value.style.opacity = '0'
  }
}

const fadeIn = () => {
  if (cursor.value) {
    cursor.value.style.opacity = '1'
  }
}

const grow = () => {
  cursor.value.style.transform += ' scale(2)'
}

const shrink = () => {
  cursor.value.style.transform =
    `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`
}

onMounted(() => {
  window.addEventListener('mousemove', moveCursor)

  document.addEventListener('mouseleave', fadeOut)
  document.addEventListener('mouseenter', fadeIn)

  window.addEventListener('blur', fadeOut)
  window.addEventListener('focus', fadeIn)

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', grow)
    el.addEventListener('mouseleave', shrink)
  })

  animate()
})

onUnmounted(() => {
  window.removeEventListener('mousemove', moveCursor)
  document.removeEventListener('mouseleave', fadeOut)
  document.removeEventListener('mouseenter', fadeIn)
  window.removeEventListener('blur', fadeOut)
  window.removeEventListener('focus', fadeIn)

  cancelAnimationFrame(animationFrame)
})
</script>
