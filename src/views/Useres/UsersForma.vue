<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

// ======================================================
// API
// ======================================================

const API_URL = 'http://127.0.0.1:5000/api'

// ======================================================
// STATE
// ======================================================

const users = ref<any[]>([])

const loading = ref(false)

const search = ref('')

const page = ref(1)

const perPage = ref(6)

const totalPages = ref(1)

// ======================================================
// DIALOGS
// ======================================================

const deleteDialog = ref(false)

const viewDialog = ref(false)

const editDialog = ref(false)

const selected = ref<any>(null)

// ======================================================
// SNACKBAR
// ======================================================

const snackbar = ref(false)

const snackbarText = ref('')

// ======================================================
// EDIT FORM
// ======================================================

const editForm = ref({
  id: null,
  username: '',
  email: ''
})

// ======================================================
// FETCH USERS
// ======================================================

async function fetchUsers() {

  loading.value = true

  try {

    const response = await fetch(
        `${API_URL}/users`
    )

    const result = await response.json()

    let data = result.data || []

    // SEARCH
    if (search.value) {

      const q =
          search.value.toLowerCase()

      data = data.filter((u: any) =>
          u.username?.toLowerCase().includes(q) ||
          u.email?.toLowerCase().includes(q)
      )
    }

    // PAGINATION
    const start =
        (page.value - 1) * perPage.value

    const end =
        start + perPage.value

    users.value =
        data.slice(start, end)

    totalPages.value = Math.max(
        1,
        Math.ceil(data.length / perPage.value)
    )

  } catch (error) {

    console.log(error)

    showMsg('Greška pri dohvaćanju korisnika')
  }

  loading.value = false
}

// ======================================================
// SEARCH
// ======================================================

let timeout: any

watch(search, () => {

  clearTimeout(timeout)

  timeout = setTimeout(() => {

    page.value = 1

    fetchUsers()

  }, 300)
})

// ======================================================
// PAGINATION
// ======================================================

watch(page, fetchUsers)

// ======================================================
// ACTIONS
// ======================================================

function openView(u: any) {

  selected.value = u

  viewDialog.value = true
}

function openEdit(u: any) {

  selected.value = u

  editForm.value = {
    ...u
  }

  editDialog.value = true
}

function openDelete(u: any) {

  selected.value = u

  deleteDialog.value = true
}

// ======================================================
// DELETE USER
// ======================================================

async function confirmDelete() {

  try {

    await fetch(
        `${API_URL}/users/${selected.value.id}`,
        {
          method: 'DELETE'
        }
    )

    deleteDialog.value = false

    showMsg('Korisnik obrisan')

    fetchUsers()

  } catch (error) {

    console.log(error)

    showMsg('Greška pri brisanju')
  }
}

// ======================================================
// UPDATE USER
// ======================================================

async function saveEdit() {

  try {

    await fetch(
        `${API_URL}/users/${editForm.value.id}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(editForm.value)
        }
    )

    editDialog.value = false

    showMsg('Korisnik ažuriran')

    fetchUsers()

  } catch (error) {

    console.log(error)

    showMsg('Greška pri ažuriranju')
  }
}

// ======================================================
// SNACKBAR
// ======================================================

function showMsg(msg: string) {

  snackbarText.value = msg

  snackbar.value = true
}

// ======================================================
// INIT
// ======================================================

onMounted(fetchUsers)
</script>

<template>

  <v-card class="pa-4">

    <!-- HEADER -->
    <v-card-title class="d-flex align-center">

      Korisnici

      <v-spacer />

    </v-card-title>

    <!-- SEARCH -->
    <v-text-field
        v-model="search"
        label="Pretraži korisnike"
        prepend-inner-icon="mdi-magnify"
        class="mb-4"
        clearable
    />

    <!-- LOADING -->
    <v-progress-linear
        v-if="loading"
        indeterminate
    />

    <!-- USER CARDS -->
    <v-row>

      <v-col
          v-for="u in users"
          :key="u.id"
          cols="12"
          md="4"
      >

        <v-card
            class="pa-3 user-card"
            elevation="4"
        >

          <v-card-title>
            {{ u.username }}
          </v-card-title>

          <v-card-subtitle>
            {{ u.email }}
          </v-card-subtitle>

          <!-- ACTIONS -->
          <v-card-actions>

            <!-- VIEW -->
            <v-tooltip text="Pregled">

              <template #activator="{ props }">

                <v-btn
                    v-bind="props"
                    icon="mdi-eye"
                    variant="text"
                    @click="openView(u)"
                    class="hover-icon"
                />

              </template>

            </v-tooltip>

            <!-- EDIT -->
            <v-tooltip text="Uredi">

              <template #activator="{ props }">

                <v-btn
                    v-bind="props"
                    icon="mdi-pencil"
                    variant="text"
                    color="blue"
                    @click="openEdit(u)"
                    class="hover-icon"
                />

              </template>

            </v-tooltip>

            <!-- DELETE -->
            <v-tooltip text="Obriši">

              <template #activator="{ props }">

                <v-btn
                    v-bind="props"
                    icon="mdi-delete"
                    variant="text"
                    color="red"
                    @click="openDelete(u)"
                    class="hover-icon"
                />

              </template>

            </v-tooltip>

          </v-card-actions>

        </v-card>

      </v-col>

    </v-row>

    <!-- PAGINATION -->
    <div class="d-flex justify-center mt-4">

      <v-btn
          :disabled="page === 1"
          @click="page--"
      >
        Prev
      </v-btn>

      <span class="mx-4">
        {{ page }} / {{ totalPages }}
      </span>

      <v-btn
          :disabled="page === totalPages"
          @click="page++"
      >
        Next
      </v-btn>

    </div>

  </v-card>

  <!-- VIEW DIALOG -->
  <v-dialog
      v-model="viewDialog"
      max-width="500"
  >

    <v-card>

      <v-card-title>
        Pregled korisnika
      </v-card-title>

      <v-card-text>

        <p>
          <b>ID:</b>
          {{ selected?.id }}
        </p>

        <p>
          <b>Username:</b>
          {{ selected?.username }}
        </p>

        <p>
          <b>Email:</b>
          {{ selected?.email }}
        </p>

      </v-card-text>

      <v-card-actions>

        <v-btn @click="viewDialog = false">
          Zatvori
        </v-btn>

      </v-card-actions>

    </v-card>

  </v-dialog>

  <!-- EDIT DIALOG -->
  <v-dialog
      v-model="editDialog"
      max-width="500"
  >

    <v-card>

      <v-card-title>
        Uredi korisnika
      </v-card-title>

      <v-card-text>

        <v-text-field
            v-model="editForm.username"
            label="Username"
        />

        <v-text-field
            v-model="editForm.email"
            label="Email"
        />

      </v-card-text>

      <v-card-actions>

        <v-btn @click="editDialog = false">
          Cancel
        </v-btn>

        <v-btn
            color="green"
            @click="saveEdit"
        >
          Save
        </v-btn>

      </v-card-actions>

    </v-card>

  </v-dialog>

  <!-- DELETE DIALOG -->
  <v-dialog
      v-model="deleteDialog"
      max-width="400"
  >

    <v-card>

      <v-card-title>
        Brisanje
      </v-card-title>

      <v-card-text>

        Obriši
        <b>{{ selected?.username }}</b>?

      </v-card-text>

      <v-card-actions>

        <v-btn @click="deleteDialog = false">
          Ne
        </v-btn>

        <v-btn
            color="red"
            @click="confirmDelete"
        >
          Da
        </v-btn>

      </v-card-actions>

    </v-card>

  </v-dialog>

  <!-- SNACKBAR -->
  <v-snackbar
      v-model="snackbar"
      timeout="2500"
  >
    {{ snackbarText }}
  </v-snackbar>

</template>

<style scoped>

.user-card {

  transition: 0.25s ease;
}

.user-card:hover {

  transform: translateY(-5px);

  box-shadow:
      0 10px 25px rgba(0,0,0,0.3);
}

.hover-icon {

  transition: 0.2s;
}

.hover-icon:hover {

  transform: scale(1.2);
}

</style>

