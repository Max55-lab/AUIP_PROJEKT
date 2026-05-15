<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const API_URL = 'http://localhost:5000'

const route = useRoute()
const router = useRouter()
const loading = ref(false)

const korisnik = reactive<any>({
  id: '',
  username: '',
  email: '',
})

async function dohvatiKorisnika() {
  loading.value = true
  try {
    const response = await fetch(`${API_URL}/users/${route.params.id}`)
    const data = await response.json()
    Object.assign(korisnik, data)
  } catch (error) {
    console.log(error)
  }
  loading.value = false
}

function povratak() {
  router.push('/users')
}

function urediKorisnika() {
  router.push(`/users/${route.params.id}/uredi`)
}

onMounted(async () => {
  await dohvatiKorisnika()
})
</script>

<template>
  <v-card max-width="700" class="mx-auto mt-5">
    <v-card-title class="d-flex align-center">
      Pregled korisnika
      <v-spacer />
      <v-btn color="primary" prepend-icon="mdi-pencil" @click="urediKorisnika">
        Uredi
      </v-btn>
    </v-card-title>

    <v-card-text v-if="!loading">
      <p><strong>ID:</strong> {{ korisnik.id }}</p>
      <p><strong>Korisničko ime:</strong> {{ korisnik.username }}</p>
      <p><strong>E-pošta:</strong> {{ korisnik.email }}</p>
    </v-card-text>

    <v-card-text v-else>
      Učitavanje korisnika...
    </v-card-text>

    <v-card-actions>
      <v-spacer />
      <v-btn variant="text" @click="povratak">Natrag</v-btn>
    </v-card-actions>
  </v-card>
</template>