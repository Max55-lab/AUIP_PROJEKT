<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const API_URL = 'http://127.0.0.1:5000'

const loading = ref(false)

const biblioteke = ref<any[]>([])
const filtriraneBiblioteke = ref<any[]>([])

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
  { title: 'Datum kupovine', value: 'purchase_date' },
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
   FORMAT DATE
========================= */
function formatirajDatum(datum: string) {
  if (!datum) return '-'

  return new Date(datum).toLocaleDateString('hr-HR')
}

/* =========================
   FILTER
========================= */
function filtrirajBiblioteke() {
  const search = pretraga.value.toLowerCase()

  filtriraneBiblioteke.value = biblioteke.value.filter((item) => {
    return (
        String(item.id).toLowerCase().includes(search) ||
        String(item.username).toLowerCase().includes(search) ||
        String(item.game_title).toLowerCase().includes(search) ||
        String(item.purchase_date).toLowerCase().includes(search)
    )
  })
}

/* =========================
   FETCH
========================= */
async function dohvatiBiblioteke() {
  try {
    loading.value = true

    const response = await fetch(`${API_URL}/library`)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()

    biblioteke.value = normalize(data)

    filtrirajBiblioteke()

  } catch (error) {
    console.error('Greška pri dohvaćanju biblioteka:', error)

    prikaziPoruku('Greška pri dohvaćanju podataka')

  } finally {
    loading.value = false
  }
}

/* =========================
   LIVE AUTO REFRESH
========================= */
let interval: any = null

function startAutoRefresh() {
  interval = setInterval(async () => {
    await dohvatiBiblioteke()
  }, 1000)
}

function stopAutoRefresh() {
  if (interval) {
    clearInterval(interval)
  }
}

/* =========================
   SEARCH
========================= */
function pretraziBiblioteke() {
  filtrirajBiblioteke()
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
  await dohvatiBiblioteke()
  startAutoRefresh()
})

onUnmounted(() => {
  stopAutoRefresh()
})
</script>

<template>
  <v-card class="ma-5">

    <!-- HEADER -->
    <v-card-title class="d-flex align-center">
      Biblioteke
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
          @update:model-value="pretraziBiblioteke"
      />

      <!-- TABLE -->
      <v-data-table
          :headers="headers"
          :items="filtriraneBiblioteke"
          :loading="loading"
          item-value="id"
      >

        <!-- FORMATIRANI DATUM -->
        <template #item.purchase_date="{ item }">
          {{ formatirajDatum(item.purchase_date) }}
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