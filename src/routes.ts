import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// =========================================================
// HOME
// =========================================================
const Pocetna = () => import('@/views/HOME/Home.vue')

// =========================================================
// GAMES
// =========================================================
const Games = () => import('@/views/Games/Game.vue')
const GamesForma = () => import('@/views/Games/GamesForma.vue')
const GamesPregled = () => import('@/views/Games/GamesPregled.vue')

// =========================================================
// USERS
// =========================================================
const Users = () => import('@/views/Useres/Users.vue')
const UsersForma = () => import('@/views/Useres/UsersForma.vue')
const UsersPregled = () => import('@/views/Useres/UsersPregled.vue')

// =========================================================
// LIBRARY
// =========================================================
const Library = () => import('@/views/Libary/Libary.vue')
const LibraryForma = () => import('@/views/Libary/LibaryForma.vue')
const LibraryPregled = () => import('@/views/Libary/LibaryPregled.vue')

// =========================================================
// REVIEWS
// =========================================================
const Reviews = () => import('@/views/Reviews/Reviews.vue')
const ReviewsForma = () => import('@/views/Reviews/ReiviewsForma.vue')
const ReviewsPregled = () => import('@/views/Reviews/ReiviewsPregled.vue')

// =========================================================
// ROUTES
// =========================================================
const routes: RouteRecordRaw[] = [

  // =========================================================
  // HOME
  // =========================================================
  {
    path: '/',
    name: 'Pocetna',
    component: Pocetna,
  },

  // =========================================================
  // GAMES
  // =========================================================
  {
    path: '/games',
    name: 'Games',
    component: Games,
  },
  {
    path: '/games/dodaj',
    name: 'GameDodaj',
    component: GamesForma,
  },
  {
    path: '/games/:id',
    name: 'GamePregled',
    component: GamesPregled,
  },
  {
    path: '/games/:id/uredi',
    name: 'GameUredi',
    component: GamesForma,
  },

  // =========================================================
  // USERS
  // =========================================================
  {
    path: '/users',
    name: 'Users',
    component: Users,
  },
  {
    path: '/users/dodaj',
    name: 'UsersDodaj',
    component: UsersForma,
  },
  {
    path: '/users/:id',
    name: 'UsersPregled',
    component: UsersPregled,
  },
  {
    path: '/users/:id/uredi',
    name: 'UsersUredi',
    component: UsersForma,
  },

  // =========================================================
  // LIBRARY
  // =========================================================
  {
    path: '/libraries',
    name: 'Library',
    component: Library,
  },
  {
    path: '/libraries/dodaj',
    name: 'LibraryDodaj',
    component: LibraryForma,
  },
  {
    path: '/libraries/:id',
    name: 'LibraryPregled',
    component: LibraryPregled,
  },
  {
    path: '/libraries/:id/uredi',
    name: 'LibraryUredi',
    component: LibraryForma,
  },

  // =========================================================
  // REVIEWS
  // =========================================================
  {
    path: '/reviews',
    name: 'Reviews',
    component: Reviews,
  },
  {
    path: '/reviews/dodaj',
    name: 'ReviewDodaj',
    component: ReviewsForma,
  },
  {
    path: '/reviews/:id',
    name: 'ReviewPregled',
    component: ReviewsPregled,
  },
  {
    path: '/reviews/:id/uredi',
    name: 'ReviewUredi',
    component: ReviewsForma,
  },
]

// =========================================================
// ROUTER
// =========================================================
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router