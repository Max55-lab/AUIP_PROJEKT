<template>
  <v-container>
    <v-card class="pa-4">
      <v-card-title>
        {{ naslov }}
      </v-card-title>

      <v-card-text>
        <v-form @submit.prevent="spremiUBiblioteku">

          <!-- USER -->
          <v-select
              v-model="biblioteka.user_id"
              :items="korisnici"
              item-title="title"
              item-value="value"
              label="Korisnik"
              required
          />

          <!-- GAME -->
          <v-select
              v-model="biblioteka.game_id"
              :items="igre"
              item-title="title"
              item-value="value"
              label="Igra"
              required
          />

          <!-- DATE -->
          <v-text-field
              v-model="biblioteka.purchase_date"
              label="Datum kupnje"
              type="date"
          />

          <!-- BUTTON -->
          <v-btn
              type="submit"
              color="primary"
              :loading="loading"
              class="mt-4"
          >
            {{ tekstGumba }}
          </v-btn>

        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const API_URL = 'http://127.0.0.1:5000'

const route = useRoute()
const router = useRouter()

const loading = ref(false)

// =========================
// DATA
// =========================
const korisnici = ref<any[]>([])
const igre = ref<any[]>([])

const biblioteka = reactive({
  user_id: '',
  game_id: '',
  purchase_date: new Date().toISOString().split('T')[0],
})

// =========================
// MODE
// =========================
const id = computed(() => route.params.id as string | undefined)
const isEdit = computed(() => !!id.value)

// =========================
// UI
// =========================
const naslov = computed(() =>
    isEdit.value ? 'Uredi stavku biblioteke' : 'Dodaj igru korisniku'
)

const tekstGumba = computed(() =>
    isEdit.value ? 'Spremi promjene' : 'Dodaj u biblioteku'
)

// =========================
// LOAD LIBRARY ITEM
// =========================
async function dohvatiBiblioteku() {
  if (!isEdit.value || !id.value) return

  loading.value = true

  try {
    const res = await fetch(`${API_URL}/library/${id.value}`)

    if (!res.ok) throw new Error()

    const data = await res.json()

    Object.assign(biblioteka, data)

  } catch (e) {
    console.log('Greška library load')
  } finally {
    loading.value = false
  }
}

// =========================
// USERS
// =========================
async function dohvatiKorisnike() {
  try {
    const res = await fetch(`${API_URL}/users`)
    const data = await res.json()

    const items = data.items ?? data

    korisnici.value = items.map((u: any) => ({
      title: u.username,
      value: u.id,
    }))

  } catch (e) {
    console.log('Greška users')
  }
}

// =========================
// GAMES
// =========================
async function dohvatiIgre() {
  try {
    const res = await fetch(`${API_URL}/games`)
    const data = await res.json()

    const items = data.items ?? data

    igre.value = items.map((g: any) => ({
      title: g.title,
      value: g.id,
    }))

  } catch (e) {
    console.log('Greška games')
  }
}

// =========================
// SAVE
// =========================
async function spremiUBiblioteku() {
  loading.value = true

  const url = isEdit.value
      ? `${API_URL}/library/${id.value}`
      : `${API_URL}/library`

  const method = isEdit.value ? 'PUT' : 'POST'

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(biblioteka),
    })

    if (!res.ok) throw new Error()

    router.push('/library')

  } catch (e) {
    console.log('Greška save')
  } finally {
    loading.value = false
  }
}

// =========================
// INIT
// =========================
onMounted(async () => {
  await Promise.all([
    dohvatiKorisnike(),
    dohvatiIgre(),
    dohvatiBiblioteku(),
  ])
})
</script>