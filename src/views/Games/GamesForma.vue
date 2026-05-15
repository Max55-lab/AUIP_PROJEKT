<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const API_URL = 'http://127.0.0.1:5000'

const route = useRoute()
const router = useRouter()

// =========================
// STATE
// =========================
const loading = ref(false)
const error = ref('')

// =========================
// MODEL (GAME)
// =========================
const igra = reactive({
  title: '',
  genre: '',
  release_year: ''
})

// =========================
// EDIT MODE
// =========================
const gameId = computed(() => route.params.id as string | undefined)
const isEdit = computed(() => !!gameId.value)

// =========================
// UI TEXT
// =========================
const naslov = computed(() =>
    isEdit.value ? 'Uredi igru' : 'Dodaj igru'
)

const buttonText = computed(() =>
    isEdit.value ? 'Spremi promjene' : 'Spremi'
)

// =========================
// API: LOAD SINGLE GAME
// =========================
async function loadGame() {
  if (!isEdit.value || !gameId.value) return

  loading.value = true
  error.value = ''

  try {
    const res = await fetch(`${API_URL}/games/${gameId.value}`)

    if (!res.ok) throw new Error('Fetch failed')

    const data = await res.json()
    Object.assign(igra, data)

  } catch (e) {
    error.value = 'Greška pri dohvaćanju igre'
  } finally {
    loading.value = false
  }
}

// =========================
// VALIDATION
// =========================
function validate(): boolean {
  if (!igra.title.trim()) {
    error.value = 'Naslov je obavezan'
    return false
  }
  return true
}

// =========================
// API: SAVE (CREATE / UPDATE)
// =========================
async function saveGame() {
  if (!validate()) return

  loading.value = true
  error.value = ''

  const url = isEdit.value
      ? `${API_URL}/games/${gameId.value}`
      : `${API_URL}/games`

  const method = isEdit.value ? 'PUT' : 'POST'

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(igra)
    })

    if (!res.ok) throw new Error('Save failed')

    router.push('/games')

  } catch (e) {
    error.value = 'Greška pri spremanju'
  } finally {
    loading.value = false
  }
}

// =========================
// NAVIGATION
// =========================
function cancel() {
  router.push('/games')
}

// =========================
// INIT
// =========================
onMounted(loadGame)
</script>

<template>
  <v-card max-width="600" class="mx-auto mt-5">
    <v-card-title>{{ naslov }}</v-card-title>

    <v-card-text>

      <v-alert v-if="error" type="error" class="mb-3">
        {{ error }}
      </v-alert>

      <v-text-field
          v-model="igra.title"
          label="Naslov igre"
      />

      <v-text-field
          v-model="igra.genre"
          label="Žanr"
      />

      <v-text-field
          v-model="igra.release_year"
          label="Godina"
          type="number"
      />

    </v-card-text>

    <v-card-actions>
      <v-spacer />

      <v-btn @click="cancel">Odustani</v-btn>

      <v-btn
          color="primary"
          :loading="loading"
          @click="saveGame"
      >
        {{ buttonText }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>