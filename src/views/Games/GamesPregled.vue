<template>
  <v-container>

    <v-row class="mb-4">
      <v-col cols="12" md="8">
        <v-text-field
            v-model="search"
            label="Pretraži igre"
            prepend-icon="mdi-magnify"
            @input="fetchGames"
            clearable
        />
      </v-col>

      <v-col cols="12" md="4" class="text-right">
        <v-btn color="primary" @click="$router.push('/games/add')">
          + Nova igra
        </v-btn>
      </v-col>
    </v-row>

    <v-alert v-if="error" type="error">
      {{ error }}
    </v-alert>

    <v-progress-linear v-if="loading" indeterminate />

    <v-row>
      <v-col v-for="game in games" :key="game.id" cols="12" md="4">
        <v-card>

          <v-card-title>{{ game.title }}</v-card-title>
          <v-card-subtitle>{{ game.genre }}</v-card-subtitle>

          <v-card-text>
            Godina: {{ game.release_year }}
          </v-card-text>

          <v-card-actions>
            <v-btn size="small" @click="$router.push(`/games/${game.id}`)">
              Pregled
            </v-btn>

            <v-btn size="small" color="primary"
                   @click="$router.push(`/games/edit/${game.id}`)">
              Edit
            </v-btn>

            <v-btn size="small" color="red" @click="deleteGame(game.id)">
              Delete
            </v-btn>
          </v-card-actions>

        </v-card>
      </v-col>
    </v-row>

    <v-pagination
        v-model="page"
        :length="totalPages"
        class="mt-5"
        @update:modelValue="fetchGames"
    />

  </v-container>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      games: [],
      search: "",
      page: 1,
      per_page: 6,
      totalPages: 1,
      loading: false,
      error: ""
    };
  },

  methods: {
    async fetchGames() {
      this.loading = true;
      this.error = "";

      try {
        const res = await axios.get("http://localhost:5000", {
          params: {
            search: this.search,
            page: this.page,
            per_page: this.per_page
          }
        });

        this.games = res.data.items;
        this.totalPages = res.data.pages;

      } catch (err) {
        this.error = "Greška pri dohvaćanju igara";
      }

      this.loading = false;
    },

    async deleteGame(id) {
      if (!confirm("Obrisati igru?")) return;

      await axios.delete(`http://localhost:5000/games/${id}`);
      this.fetchGames();
    }
  },

  mounted() {
    this.fetchGames();
  }
};
</script>