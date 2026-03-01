<script setup lang="ts">
import type { IFilm } from '@/models/film';
import { ref, onMounted } from 'vue';

const film = ref<IFilm | null>(null);
const url = import.meta.env.VITE_API_URL
const id = Number((window.location.pathname).split('/').pop());
onMounted(async () => {
    const response = await fetch(`${url}/films/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    film.value = result;
});
</script>

<template>
    <div class="d-flex-center">
        <div class="f box-shadow border-radius p-2 mt-1 w-50">
            <h2> Movie</h2>
            <div>
                <h3>{{ film?.title }}</h3>
                <p>{{ film?.description }}</p>
                <p><strong>Release Year:</strong> {{ film?.releaseYear }}</p>
                <p><strong>Language ID:</strong> {{ film?.languageId }}</p>
                <p><strong>Rental Duration:</strong> {{ film?.rentalDuration }} days</p>
                <p><strong>Rental Rate:</strong> ${{ film?.rentalRate }}</p>
                <p><strong>Length:</strong> {{ film?.length }} minutes</p>
                <p><strong>Replacement Cost:</strong> ${{ film?.replacementCost }}</p>
                <p><strong>Rating:</strong> {{ film?.rating }}</p>
                <p><strong>Special Features:</strong> {{ film?.specialFeatures }}</p>
            </div>
        </div>
    </div>
</template>