<template>
  <v-app>

    <!-- NAVBAR -->
    <v-app-bar
        flat
        border
        color="white"
    >
      <v-container class="d-flex align-center">

        <!-- LOGO -->
        <v-icon
            icon="mdi-controller"
            color="primary"
            size="32"
            class="mr-2 logo"
            @click="router.push('/')"
        />

        <div
            class="text-h6 font-weight-bold logo"
            @click="router.push('/')"
        >
          Gaming Hub
        </div>

        <v-spacer />

        <!-- DESKTOP NAV -->
        <div class="d-none d-md-flex align-center ga-2">
          <v-btn
              v-for="link in links"
              :key="link.link"
              :to="link.link"
              variant="text"
              class="text-capitalize nav-btn"
          >
            {{ link.text }}
          </v-btn>
        </div>

        <!-- MOBILE MENU BUTTON -->
        <v-btn
            class="d-flex d-md-none"
            icon="mdi-menu"
            variant="text"
            @click="drawer = !drawer"
        />

      </v-container>
    </v-app-bar>

    <!-- MOBILE NAV DRAWER -->
    <v-navigation-drawer
        v-model="drawer"
        temporary
        location="right"
    >
      <v-list>
        <v-list-item
            v-for="link in links"
            :key="link.link"
            :to="link.link"
            @click="drawer = false"
        >
          <v-list-item-title>
            {{ link.text }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- MAIN -->
    <v-main class="bg-grey-lighten-4">
      <v-container class="py-8">
        <router-view />
      </v-container>
    </v-main>

    <!-- FOOTER -->
    <v-footer border class="text-center py-4">
      <div class="text-caption text-grey">
        {{ new Date().getFullYear() }} — <strong>Gaming Hub Student Project</strong>
      </div>
    </v-footer>

  </v-app>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const drawer = ref(false)

const links = [
  { link: '/', text: 'Početna' },
  { link: '/games', text: 'Igre' },
  { link: '/users', text: 'Korisnici' },
  { link: '/libraries', text: 'Biblioteke' },
  { link: '/reviews', text: 'Recenzije' },
]
</script>

<style>

/* UX polish */
.logo {
  cursor: pointer;
  transition: 0.2s ease;
}

.logo:hover {
  transform: scale(1.05);
}

/* nav hover */
.nav-btn {
  transition: 0.2s ease;
}

.nav-btn:hover {
  transform: translateY(-2px);
}
</style>