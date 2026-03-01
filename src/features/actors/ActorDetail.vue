<script setup lang="ts">
import type { IFilm } from '@/models/film';
import { ref, onMounted } from 'vue';

const films = ref<IFilm[] | null>(null);
const url = import.meta.env.VITE_API_URL
const id = Number((window.location.pathname).split('/').pop());
onMounted(async () => {
    const response = await fetch(`${url}/films/actor/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    films.value = result;
});
</script>

<template>
    <div class="d-flex-center">
        <div class="mft-1">
            <h2>Movies list </h2>

            <table class="styled-table">
                <thead>
                    <tr>
                        <th>Movie</th>
                        <th>Rating</th>
                        <th>Release Year</th>
                        <th>Language</th>
                        <th>Special Features</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="film of films" :key="film.filmId">
                        <td>{{ film.title }}</td>
                        <td>{{ film.rating }}</td>
                        <td> {{ film.releaseYear }}</td>
                        <td>{{ film.language }}</td>
                        <td>{{ film.specialFeatures }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

</template>