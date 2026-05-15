<script setup lang="ts">
import { onMounted, ref } from 'vue'

const API_URL = 'http://127.0.0.1:5000'

const loading = ref(false)

const recenzije = ref<any[]>([])
const filtriraneRecenzije = ref<any[]>([])

const pretraga = ref('')

const snackbar = ref(false)
const snackbar_tekst = ref('')

/* =========================
   HEADERS
========================= */
const headers = [
  { title: 'ID', value: 'id' },
  { title: 'Korisnik', value: 'username' },
  { title: 'Igra', value: 'game_title' },
  { title: 'Ocjena', value: 'rating' },
]

/* =========================
   NORMALIZE
========================= */
function normalize(data: any) {
  if (Array.isArray(data)) return data

  if (data?.items && Array.isArray(data.items)) {
    return data.items
  }

  if (data?.data && Array.isArray(data.data)) {
    return data.data
  }

  if (typeof data === 'object' && data !== null) {
    return Object.values(data)
  }

  return []
}

/* =========================
   FILTER
========================= */
function filtrirajRecenzije() {
  const search = pretraga.value.toLowerCase()

  filtriraneRecenzije.value = recenzije.value.filter((item) => {
    return (
        String(item.id).toLowerCase().includes(search) ||
        String(item.username).toLowerCase().includes(search) ||
        String(item.game_title).toLowerCase().includes(search) ||
        String(item.rating).toLowerCase().includes(search)
    )
  })
}

/* =========================
   FETCH
========================= */
async function dohvatiRecenzije() {
  try {
    loading.value = true

    const response = await fetch(`${API_URL}/reviews`)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()

    recenzije.value = normalize(data)

    filtrirajRecenzije()

  } catch (error) {
    console.error('Greška pri dohvaćanju recenzija:', error)

    prikaziPoruku('Greška pri dohvaćanju podataka')

  } finally {
    loading.value = false
  }
}

/* =========================
   SEARCH
========================= */
function pretraziRecenzije() {
  filtrirajRecenzije()
}

/* =========================
   SNACKBAR
========================= */
function prikaziPoruku(text: string) {
  snackbar_tekst.value = text
  snackbar.value = true
}

/* =========================
   INIT
========================= */
onMounted(async () => {
  await dohvatiRecenzije()
})
</script>

<template>
  <v-card class="ma-5">

    <!-- HEADER -->
    <v-card-title class="d-flex align-center">
      Recenzije Igara
    </v-card-title>

    <!-- CONTENT -->
    <v-card-text>

      <!-- SEARCH -->
      <v-text-field
          v-model="pretraga"
          label="Pretraži"
          prepend-inner-icon="mdi-magnify"
          clearable
          class="mb-4"
          @update:model-value="pretraziRecenzije"
      />

      <!-- TABLE -->
      <v-data-table
          :headers="headers"
          :items="filtriraneRecenzije"
          :loading="loading"
          item-value="id"
      >

        <!-- STARS -->
        <template #item.rating="{ item }">

          <v-rating
              :model-value="item.rating"
              color="orange"
              density="compact"
              readonly
          />

        </template>

      </v-data-table>

    </v-card-text>
  </v-card>

  <!-- SNACKBAR -->
  <v-snackbar
      v-model="snackbar"
      timeout="3000"
  >
    {{ snackbar_tekst }}
  </v-snackbar>
</template>