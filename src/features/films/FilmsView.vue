<script setup lang="ts">
import FlipCard from '@/components/FlipCard.vue';
import CardContainer from '@/components/CardContainer.vue';
import PaginationView from '@/components/Pagination.vue';
import { ref, watch } from 'vue';
import type { IFilm } from '@/models/film';
const url = import.meta.env.VITE_API_URL
const page = ref(1);
const total = ref(0);
const films = ref<IFilm[]>([]);
const loading = ref(true);
const error = ref('');

const movieUrl = `${url}/films`;

watch(page, async (newPage) => {
    loading.value = true;
    try {
        const response = await fetch(`${movieUrl}?page=${newPage}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        films.value = result.data;
        total.value = result.totalPages;
        error.value = '';
    } catch (err: unknown) {
        if (err instanceof Error)
            error.value = err.message;
        else
            error.value = 'An unknown error occurred';
        films.value = [];
    } finally {
        loading.value = false;
    }
}, { immediate: true });
</script>
<template>
    <div class="mt-1">
        <h1 class="align-center">Movies</h1>
        <div v-if="loading">Loading...</div>
        <div v-if="error">{{ error }}</div>
        <card-container>
            <div v-for="film of films" :key="film.filmId">
                <flip-card>
                    <div class="p-1">
                        <h3>{{ film.title }}</h3>
                        <br>
                        <span class="label">Rating:</span><span class="field"> {{ film.rating }}</span> <br><br>
                        <span class="label">Release Year:</span><span class="field">{{ film.releaseYear }}</span>
                    </div>
                    <template v-slot:back>
                        <div class="p-1 card-host">
                            <p>{{ film.description }}</p>
                            <div class="button-wrapper">
                                <!--  <button class='button-a' router-link="/movies/{{ film.filmId }}">View Details</button>
                            -->
                                <router-link :to="`/movies/${film.filmId}`" custom v-slot="{ navigate }">
                                    <button class='button-a' @click="navigate" role="link">
                                        View Details
                                    </button>
                                </router-link>
                            </div>
                        </div>
                    </template>
                </flip-card>
            </div>
        </card-container>
        <div>
            <pagination-view :total="total" :currentPage="page" @pageChanged="page = $event" />
        </div>
    </div>
</template>
