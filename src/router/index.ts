import ErrorTest from '@/components/ErrorTest.vue'
import NotFound from '@/components/NotFound.vue'
import HeroPage from '@/pages/heroPage.vue'
import PreviewPage from '@/pages/PreviewPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HeroPage },
    { path: '/preview', name: 'preview', component: PreviewPage },
    { path: '/error-test', name: 'error-test', component: ErrorTest },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFound },
  ],
})

export default router
