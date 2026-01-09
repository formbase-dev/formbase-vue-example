import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import ThankYou from './pages/ThankYou.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/thank-you', component: ThankYou },
  ],
})

export default router
