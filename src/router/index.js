import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/HelloWorld.vue'
import Bottle from '../components/Bottle.vue'

const routes = [
  {
    path: '/',
    component: Home
  },
  {
    path: '/bottle',
    component: Bottle
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router