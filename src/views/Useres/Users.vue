<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const API_URL = 'http://localhost:5000'
const router = useRouter()

const loading = ref(false)

// dialogs
const prikazi_dialog_brisanje = ref(false)
const korisnik_za_brisanje = ref<any>(null)

// add user (ostavljeno jer nisi tražio brisanje)
const prikazi_dialog_dodavanje = ref(false)
const novi_korisnik = ref({
  username: '',
  email: '',
})

// data
const korisnici = ref<any[]>([])
const pretraga = ref('')

// headers (bez edit opcije)
const headers = [
  { title: 'ID', value: 'id' },
  { title: 'Korisničko ime', value: 'username' },
  { title: 'E-pošta', value: 'email' },
  { title: 'Akcije', key: 'actions', sortable: false },
]

/* =========================
   NORMALIZE
========================= */
function normalizeUsers(data: any) {
  if (Array.isArray(data)) return data
  if (data?.items) return data.items
  return Object.values(data || [])
}

/* =========================
   GET USERS
========================= */
async function dohvatiKorisnike() {
  loading.value = true

  try {
    const response = await fetch(
        `${API_URL}/users?q=${encodeURIComponent(pretraga.value)}`
    )

    const data = await response.json()
    korisnici.value = normalizeUsers(data)

  } catch (error) {
    console.error('Greška pri dohvaćanju korisnika:', error)
  }

  loading.value = false
}

/* =========================
   ADD USER
========================= */
async function dodajKorisnika() {
  if (!novi_korisnik.value.username || !novi_korisnik.value.email) return

  loading.value = true

  try {
    await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novi_korisnik.value),
    })

    await dohvatiKorisnike()

    prikazi_dialog_dodavanje.value = false

    novi_korisnik.value = {
      username: '',
      email: '',
    }
  } catch (error) {
    console.error('Greška pri dodavanju korisnika:', error)
  }

  loading.value = false
}

/* =========================
   VIEW
========================= */
function pregledaj(korisnik: any) {
  router.push(`/users/${korisnik.id}`)
}

/* =========================
   DELETE
========================= */
function otvoriBrisanje(korisnik: any) {
  korisnik_za_brisanje.value = korisnik
  prikazi_dialog_brisanje.value = true
}

function zatvoriBrisanje() {
  korisnik_za_brisanje.value = null
  prikazi_dialog_brisanje.value = false
}

async function obrisiKorisnika() {
  if (!korisnik_za_brisanje.value) return

  loading.value = true

  try {
    await fetch(
        `${API_URL}/users/${korisnik_za_brisanje.value.id}`,
        { method: 'DELETE' }
    )

    await dohvatiKorisnike()
  } catch (error) {
    console.error('Greška pri brisanju:', error)
  }

  loading.value = false
  zatvoriBrisanje()
}

/* =========================
   INIT
========================= */
onMounted(() => {
  dohvatiKorisnike()
})
</script>

<template>
  <v-card class="ma-5">
    <v-card-title class="d-flex align-center">
      Korisnici
      <v-spacer />

      <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="prikazi_dialog_dodavanje = true"
      >
        Dodaj Korisnika
      </v-btn>
    </v-card-title>

    <v-card-text>

      <v-text-field
          v-model="pretraga"
          label="Pretraži korisnike"
          prepend-inner-icon="mdi-magnify"
          clearable
          class="mb-4"
          @update:model-value="dohvatiKorisnike"
      />

      <v-data-table
          :headers="headers"
          :items="korisnici"
          :loading="loading"
          no-data-text="Nema pronađenih korisnika"
      >
        <template #item.actions="{ item }">

          <!-- VIEW -->
          <v-btn
              icon="mdi-eye"
              size="small"
              variant="text"
              @click="pregledaj(item)"
          />

          <!-- DELETE ONLY -->
          <v-btn
              icon="mdi-delete"
              size="small"
              variant="text"
              @click="otvoriBrisanje(item)"
          />

        </template>
      </v-data-table>

    </v-card-text>
  </v-card>

  <!-- DELETE DIALOG -->
  <v-dialog v-model="prikazi_dialog_brisanje" max-width="500">
    <v-card>
      <v-card-title>Potvrda brisanja</v-card-title>

      <v-card-text>
        Jeste li sigurni da želite obrisati korisnika
        <b>{{ korisnik_za_brisanje?.username }}</b>?
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="zatvoriBrisanje">Odustani</v-btn>
        <v-btn color="red" :loading="loading" @click="obrisiKorisnika">
          Obriši
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <!-- ADD USER DIALOG -->
  <v-dialog v-model="prikazi_dialog_dodavanje" max-width="500">
    <v-card>
      <v-card-title>Dodaj korisnika</v-card-title>

      <v-card-text>
        <v-text-field v-model="novi_korisnik.username" label="Korisničko ime" />
        <v-text-field v-model="novi_korisnik.email" label="E-mail" />
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="prikazi_dialog_dodavanje = false">
          Odustani
        </v-btn>
        <v-btn color="primary" :loading="loading" @click="dodajKorisnika">
          Spremi
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>