<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const API_URL = 'http://127.0.0.1:5000'

const route = useRoute()
const router = useRouter()
const loading = ref(false)

const stavka = reactive<any>({
  id: '',
  user_id: '',
  game_id: '',
  added_at: '',
  username: '', // Dodatno polje ako backend šalje ime
  game_title: '',    // Dodatno polje ako backend šalje naslov
})

async function dohvatiBiblioteku() {
  loading.value = true
  try {
    const response = await fetch(`${API_URL}/library/${route.params.id}`)
    const data = await response.json()
    Object.assign(stavka, data)
  } catch (error) {
    console.log(error)
  }
  loading.value = false
}

function povratak() {
  router.push('/library')
}

function urediStavku() {
  router.push(`/library/${route.params.id}/uredi`)
}

onMounted(async () => {
  await dohvatiBiblioteku()
})
</script>

<template>
  <v-card max-width="700" class="mx-auto mt-5">
    <v-card-title class="d-flex align-center">
      Pregled vlasništva
      <v-spacer />
      <v-btn color="primary" prepend-icon="mdi-pencil" @click="urediStavku">
        Uredi
      </v-btn>
    </v-card-title>

    <v-card-text v-if="!loading">
      <p><strong>ID zapisa:</strong> {{ stavka.id }}</p>
      <p><strong>Korisnik (ID):</strong> {{ stavka.user_id }} ({{ stavka.user_username || 'Nema imena' }})</p>
      <p><strong>Igra (ID):</strong> {{ stavka.game_id }} ({{ stavka.game_title || 'Nema naslova' }})</p>
      <p><strong>Datum kupovine:</strong> {{ stavka.purchase_date }}</p>
    </v-card-text>

    <v-card-text v-else>
      Učitavanje podataka o vlasništvu...
    </v-card-text>

    <v-card-actions>
      <v-spacer />
      <v-btn variant="text" @click="povratak">Natrag na listu</v-btn>
    </v-card-actions>
  </v-card>
</template>