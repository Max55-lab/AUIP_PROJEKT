<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const API_URL = 'http://localhost:5000'

const router = useRouter()

const loading = ref(false)

const igre = ref<any[]>([])
const igra_za_brisanje = ref<any>(null)

const pretraga = ref('')

const prikazi_dialog_brisanje = ref(false)

const snackbar = ref(false)
const snackbar_tekst = ref('')

// Pagination
const stranica = ref(1)
const poStranici = ref(8)
const ukupnoStranica = ref(1)

async function dohvatiIgre() {
  loading.value = true

  try {
    const response = await fetch(
        `${API_URL}/games?search=${encodeURIComponent(pretraga.value)}&page=${stranica.value}&per_page=${poStranici.value}`
    )

    const data = await response.json()

    igre.value = data.items || []
    ukupnoStranica.value = data.total_pages || 1
  } catch (error) {
    console.log(error)
    prikaziPoruku('Greška pri dohvaćanju igara')
  }

  loading.value = false
}

function idiNaDodavanje() {
  router.push('/games/dodaj')
}



function uredi(igra: any) {
  router.push(`/games/${igra.id}/uredi`)
}

function otvoriBrisanje(igra: any) {
  igra_za_brisanje.value = igra
  prikazi_dialog_brisanje.value = true
}

function zatvoriBrisanje() {
  igra_za_brisanje.value = null
  prikazi_dialog_brisanje.value = false
}

function prikaziPoruku(poruka: string) {
  snackbar_tekst.value = poruka
  snackbar.value = true
}

async function obrisiIgru() {
  if (!igra_za_brisanje.value) {
    return
  }

  loading.value = true

  try {
    await fetch(`${API_URL}/games/${igra_za_brisanje.value.id}`, {
      method: 'DELETE',
    })

    prikaziPoruku('Igra uspješno obrisana')

    await dohvatiIgre()
  } catch (error) {
    console.log(error)
    prikaziPoruku('Greška pri brisanju igre')
  }

  loading.value = false
  zatvoriBrisanje()
}

async function pretraziIgre() {
  stranica.value = 1
  await dohvatiIgre()
}

async function promijeniStranicu(novaStranica: number) {
  stranica.value = novaStranica
  await dohvatiIgre()
}

onMounted(async () => {
  await dohvatiIgre()
})
</script>

<template>
  <div>
    <!-- Header -->
    <div class="d-flex align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">
          Igre
        </h1>

        <div class="text-grey">
          Upravljanje video igrama
        </div>
      </div>

      <v-spacer />

      <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="idiNaDodavanje"
      >
        Dodaj igru
      </v-btn>
    </div>

    <!-- Search -->
    <v-card class="mb-6">
      <v-card-text>
        <v-text-field
            v-model="pretraga"
            label="Pretraži igre"
            prepend-inner-icon="mdi-magnify"
            clearable
            hide-details
            @update:model-value="pretraziIgre"
        />
      </v-card-text>
    </v-card>

    <!-- Loading -->
    <div
        v-if="loading"
        class="d-flex justify-center py-10"
    >
      <v-progress-circular
          indeterminate
          color="primary"
      />
    </div>

    <!-- Cards -->
    <v-row v-else>
      <v-col
          v-for="igra in igre"
          :key="igra.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
      >
        <v-card
            class="h-100 d-flex flex-column"
            elevation="2"
        >
          <v-card-item>
            <v-card-title>
              {{ igra.title }}
            </v-card-title>

            <v-card-subtitle>
              {{ igra.genre }}
            </v-card-subtitle>
          </v-card-item>

          <v-card-text>
            <div class="mb-2">
              <strong>ID:</strong>
              {{ igra.id }}
            </div>

            <div>
              <strong>Godina:</strong>
              {{ igra.release_year }}
            </div>
          </v-card-text>

          <v-spacer />

          <!-- CRUD Actions -->
          <v-card-actions>


            <v-tooltip text="Uredi">
              <template #activator="{ props }">
                <v-btn
                    v-bind="props"
                    icon="mdi-pencil"
                    variant="text"
                    @click="uredi(igra)"
                />
              </template>
            </v-tooltip>

            <v-tooltip text="Obriši">
              <template #activator="{ props }">
                <v-btn
                    v-bind="props"
                    icon="mdi-delete"
                    variant="text"
                    color="red"
                    @click="otvoriBrisanje(igra)"
                />
              </template>
            </v-tooltip>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Pagination -->
    <div class="d-flex justify-center mt-8">
      <v-pagination
          :model-value="stranica"
          :length="ukupnoStranica"
          @update:model-value="promijeniStranicu"
      />
    </div>

    <!-- Delete Dialog -->
    <v-dialog
        v-model="prikazi_dialog_brisanje"
        max-width="500"
    >
      <v-card>
        <v-card-title>
          Potvrda brisanja
        </v-card-title>

        <v-card-text>
          Jeste li sigurni da želite obrisati ovu igru?
        </v-card-text>

        <v-card-actions>
          <v-spacer />

          <v-btn
              variant="text"
              @click="zatvoriBrisanje"
          >
            Odustani
          </v-btn>

          <v-btn
              color="red"
              :loading="loading"
              @click="obrisiIgru"
          >
            Obriši
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar
        v-model="snackbar"
        timeout="3000"
    >
      {{ snackbar_tekst }}
    </v-snackbar>
  </div>
</template>