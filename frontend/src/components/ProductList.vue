<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const products = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:8000/api/products')
    products.value = res.data
  } catch (err) {
    console.error('API Error:', err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h2>Daftar Produk (Dummy)</h2>

    <div v-if="loading">Loading...</div>

    <ul v-else>
      <li v-for="p in products" :key="p.id">{{ p.name }} - Rp {{ p.price }}</li>
    </ul>
  </div>
</template>
