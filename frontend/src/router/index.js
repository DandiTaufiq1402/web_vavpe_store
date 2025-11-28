import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import ProductPage from '../components/ProductList.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
  },
  {
    path: '/products',
    name: 'products',
    component: ProductPage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

//install axios
