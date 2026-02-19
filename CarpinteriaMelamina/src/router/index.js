import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Servicios from '../views/Servicios.vue'
import Proyectos from '../views/Proyectos.vue'
import Nosotros from '../views/Nosotros.vue'
import Contacto from '../views/Contacto.vue'

const routes = [
  { path: '/', component: Home }, // Home como raíz
  { path: '/servicios', component: Servicios },
  { path: '/proyectos', component: Proyectos },
  { path: '/nosotros', component: Nosotros },
  { path: '/contacto', component: Contacto }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
