<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const API_URL = 'http://localhost:5000'

const route = useRoute()
const router = useRouter()

const loading = ref(false)

// =========================
// DATA
// =========================
const korisnici = ref<any[]>([])
const igre = ref<any[]>([])

const recenzija = reactive({
  user_id: '',
  game_id: '',
  rating: 1,
  comment: '',
})

// =========================
// MODE
// =========================
const id = computed(() => route.params.id as string | undefined)
const isEdit = computed(() => !!id.value)

// =========================
// UI TEXT
// =========================
const naslov = computed(() =>
    isEdit.value ? 'Uredi recenziju' : 'Ostavi recenziju'
)

const tekstGumba = computed(() =>
    isEdit.value ? 'Spremi promjene' : 'Objavi recenziju'
)

// =========================
// LOAD REVIEW
// =========================
async function dohvatiRecenziju() {
  if (!isEdit.value || !id.value) return

  try {
    const res = await fetch(`${API_URL}/reviews/${id.value}`)
    if (!res.ok) throw new Error()

    const data = await res.json()

    Object.assign(recenzija, {
      user_id: data.user_id,
      game_id: data.game_id,
      rating: data.rating,
      comment: data.comment,
    })

  } catch (e) {
    console.log('Greška pri dohvaćanju recenzije')
  }
}

// =========================
// LOAD USERS
// =========================
async function dohvatiKorisnike() {
  try {
    const res = await fetch(`${API_URL}/users`)
    const data = await res.json()

    const items = data.items ?? data

    korisnici.value = items.map((u: any) => ({
      title: u.username,
      value: u.id
    }))

  } catch (e) {
    console.log('Greška users')
  }
}

// =========================
// LOAD GAMES
// =========================
async function dohvatiIgre() {
  try {
    const res = await fetch(`${API_URL}/games`)
    const data = await res.json()

    const items = data.items ?? data

    igre.value = items.map((g: any) => ({
      title: g.title,
      value: g.id
    }))

  } catch (e) {
    console.log('Greška games')
  }
}

// =========================
// SAVE
// =========================
async function spremiRecenziju() {
  loading.value = true

  const url = isEdit.value
      ? `${API_URL}/reviews/${id.value}`
      : `${API_URL}/reviews`

  const method = isEdit.value ? 'PUT' : 'POST'

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recenzija),
    })

    if (!res.ok) throw new Error()

    router.push('/reviews')

  } catch (e) {
    console.log('Greška pri spremanju')
  } finally {
    loading.value = false
  }
}

// =========================
// INIT (PARALLEL LOAD)
// =========================
onMounted(async () => {
  await Promise.all([
    dohvatiKorisnike(),
    dohvatiIgre(),
    dohvatiRecenziju(),
  ])
})
</script>