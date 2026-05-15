<script setup lang="ts">
import { onMounted, ref } from 'vue'

const API_URL = 'http://localhost:5000'

const loading = ref(false)
const reviews = ref<any[]>([])

const headers = [
  { title: 'ID', value: 'id' },
  { title: 'User ID', value: 'user_id ' },
  { title: 'Game ID', value: 'game_id' },
  { title: 'Rating', value: 'rating' },
  { title: 'Comment', value: 'comment' },
]

async function dohvatiReviews() {
  loading.value = true

  try {
    const res = await fetch(`${API_URL}/reviews`)
    const data = await res.json()

    console.log('REVIEWS:', data)

    reviews.value = data
  } catch (err) {
    console.log('Greška:', err)
  }

  loading.value = false
}

onMounted(() => {
  dohvatiReviews()
})
</script>

<template>
  <v-card>
    <v-card-title>
      Reviews
    </v-card-title>

    <v-card-text>
      <v-data-table
          :headers="headers"
          :items="reviews"
          :loading="loading"
      >
        <template #no-data>
          Nema review-a u bazi
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>