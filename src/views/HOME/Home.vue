<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const pretraga = ref('')
const showSearch = ref(false)

/* DATA */
const statistika = [
  { title: 'Games', value: '199', icon: 'mdi-controller', color: 'primary', route: '/games' },
  { title: 'Users', value: '52', icon: 'mdi-account-group', color: 'success', route: '/users' },
  { title: 'Libraries', value: '126', icon: 'mdi-bookshelf', color: 'warning', route: '/libraries' },
  { title: 'Reviews', value: '87', icon: 'mdi-star', color: 'error', route: '/reviews' },
]

const reviews = [
  { username: 'lara_app', game: 'Cyberpunk 2077', rating: '92%' },
  { username: 'reno_test', game: 'GTA V', rating: '88%' },
  { username: 'maja_dev', game: 'Elden Ring', rating: '96%' },
  { username: 'tin_sql', game: 'CS2', rating: '81%' },
]

const games = [
  { title: 'Cyberpunk 2077', genre: 'RPG', players: '1.2M' },
  { title: 'GTA V', genre: 'Action', players: '2.8M' },
  { title: 'Valorant', genre: 'FPS', players: '3.1M' },
  { title: 'CS2', genre: 'FPS', players: '2.4M' },
]

/* 🔍 SEARCH LOGIC */
const filteredGames = computed(() => {
  if (!pretraga.value) return games
  return games.filter(g =>
      g.title.toLowerCase().includes(pretraga.value.toLowerCase()) ||
      g.genre.toLowerCase().includes(pretraga.value.toLowerCase())
  )
})

const filteredReviews = computed(() => {
  if (!pretraga.value) return reviews
  return reviews.filter(r =>
      r.username.toLowerCase().includes(pretraga.value.toLowerCase()) ||
      r.game.toLowerCase().includes(pretraga.value.toLowerCase())
  )
})

const suggestions = computed(() => {
  if (!pretraga.value) return []
  return games
      .filter(g => g.title.toLowerCase().includes(pretraga.value.toLowerCase()))
      .slice(0, 5)
})

function goToGame(title: string) {
  pretraga.value = ''
  showSearch.value = false
  router.push('/games')
}
</script>

<template>
  <div>

    <!-- HERO -->
    <v-card class="pa-8 mb-8 rounded-xl hero" color="#111827" theme="dark" elevation="0">
      <div class="d-flex align-center flex-wrap">
        <div>
          <div class="text-overline text-purple-lighten-2 mb-2">
            GAMING HUB PLATFORM
          </div>

          <h1 class="text-h3 font-weight-bold mb-4 float-in">
            Gaming Dashboard
          </h1>

          <div class="text-grey-lighten-1 text-body-1 mb-6">
            Upravljaj igrama, korisnicima i recenzijama.
          </div>

          <div class="d-flex ga-4 flex-wrap">
            <v-btn color="primary" size="large" prepend-icon="mdi-controller"
                   @click="router.push('/games')" class="btn-pop">
              Pregledaj igre
            </v-btn>

            <v-btn variant="outlined" size="large" prepend-icon="mdi-account-group"
                   @click="router.push('/users')" class="btn-pop">
              Korisnici
            </v-btn>
          </div>
        </div>

        <v-spacer />

        <v-icon icon="mdi-gamepad-variant" size="180" color="primary" class="opacity-50 floating" />
      </div>
    </v-card>

    <!-- 🔍 SEARCH (INTERACTIVE) -->
    <v-card class="mb-8 rounded-xl search-card" elevation="0">
      <v-card-text>

        <v-text-field
            v-model="pretraga"
            label="Pretraži igre, korisnike..."
            prepend-inner-icon="mdi-magnify"
            variant="solo-filled"
            hide-details
            @focus="showSearch = true"
        />

        <!-- DROPDOWN SUGGESTIONS -->
        <v-card v-if="showSearch && suggestions.length" class="mt-2 suggestion-box">
          <v-list>
            <v-list-item
                v-for="s in suggestions"
                :key="s.title"
                @click="goToGame(s.title)"
                class="hover-item"
            >
              <v-list-item-title>
                🎮 {{ s.title }}
              </v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>

      </v-card-text>
    </v-card>

    <!-- STATISTIKA -->
    <v-row class="mb-6">
      <v-col
          v-for="item in statistika"
          :key="item.title"
          cols="12"
          md="6"
          lg="3"
      >
        <v-card
            class="rounded-xl pa-2 cursor-pointer card-hover"
            elevation="0"
            @click="router.push(item.route)"
        >
          <v-card-text>
            <div class="d-flex align-center">
              <div>
                <div class="text-gr        ey text-subtitle-2 mb-1">
                  {{ item.title }}
                </div>
                <div class="text-h4 font-weight-bold">
                  {{ item.value }}
                </div>
              </div>

              <v-spacer />

              <v-avatar :color="item.color" size="56">
                <v-icon size="30">{{ item.icon }}</v-icon>
              </v-avatar>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- MAIN GRID -->
    <v-row>

      <!-- GAMES -->
      <v-col cols="12" lg="8">
        <v-card class="rounded-xl" elevation="0">
          <v-card-title>Popular Games</v-card-title>
          <v-divider />

          <v-table>
            <thead>
            <tr>
              <th>Game</th>
              <th>Genre</th>
              <th>Players</th>
            </tr>
            </thead>

            <tbody>
            <tr
                v-for="game in filteredGames"
                :key="game.title"
                class="row-anim"
            >
              <td>{{ game.title }}</td>
              <td>{{ game.genre }}</td>
              <td>{{ game.players }}</td>
            </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>

      <!-- REVIEWS -->
      <v-col cols="12" lg="4">
        <v-card class="rounded-xl" elevation="0">
          <v-card-title>Latest Reviews</v-card-title>
          <v-divider />

          <v-list>
            <v-list-item
                v-for="review in filteredReviews"
                :key="review.username + review.game"
                class="review-item"
            >
              <template #prepend>
                <v-avatar color="primary">
                  {{ review.username.charAt(0).toUpperCase() }}
                </v-avatar>
              </template>

              <v-list-item-title>
                {{ review.username }}
              </v-list-item-title>

              <v-list-item-subtitle>
                {{ review.game }}
              </v-list-item-subtitle>

              <template #append>
                <v-chip color="success" size="small">
                  {{ review.rating }}
                </v-chip>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

    </v-row>

  </div>
</template>

<style scoped>
/* 🔥 HOVER EFFECTS */
.cursor-pointer {
  cursor: pointer;
  transition: 0.2s ease;
}

.card-hover:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
}

/* 🎮 HERO ANIMATION */
.floating {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

/* ✨ TEXT ANIMATION */
.float-in {
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 🔍 SEARCH DROPDOWN */
.suggestion-box {
  border-radius: 12px;
  overflow: hidden;
}

.hover-item:hover {
  background: rgba(255,255,255,0.05);
}

/* 📊 ROW ANIMATION */
.row-anim {
  transition: all 0.2s ease;
}

.row-anim:hover {
  background: rgba(255,255,255,0.05);
  transform: scale(1.01);
}

/* BUTTON POP */
.btn-pop {
  transition: 0.2s ease;
}

.btn-pop:hover {
  transform: scale(1.05);
}
</style>