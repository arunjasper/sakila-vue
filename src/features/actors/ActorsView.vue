<script setup lang="ts">
import CardView from '@/components/CardView.vue';
import CardContainer from '@/components/CardContainer.vue';
import PaginationView from '@/components/Pagination.vue';
import { ref, watch } from 'vue';
import type { IActor } from '@/models/actor';
const url = import.meta.env.VITE_API_URL
const page = ref(1);
const total = ref(0);
const actors = ref<IActor[]>([]);
const loading = ref(true);
const error = ref('');
const actorsUrl = `${url}/actors`;

watch(page, async (newPage) => {
    loading.value = true;
    try {
        const response = await fetch(`${actorsUrl}?page=${newPage}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        actors.value = result.data;
        total.value = result.totalPages;
        error.value = '';
    } catch (err: unknown) {
        if (err instanceof Error)
            error.value = err.message;
        else
            error.value = 'An unknown error occurred';
        actors.value = [];
    } finally {
        loading.value = false;
    }
}, { immediate: true });
</script>
<template>
    <div class="mt-1">
        <h1 class="align-center">Actors</h1>
        <div v-if="loading">Loading...</div>
        <div v-if="error">{{ error }}</div>
        <card-container>
            <div v-for="actor of actors" :key="actor.actorId">
                <card-view>
                    <div class="p-1 card-host">
                        <h3>{{ actor.actorFirstName + " " + actor.actorLastName }}</h3>
                        <div class="button-wrapper">
                            <router-link :to="`/actors/${actor.actorId}`" custom v-slot="{ navigate }">
                                <button class='button-a' @click="navigate" role="link">
                                    View Details
                                </button>
                            </router-link>
                        </div>
                    </div>
                </card-view>
            </div>
        </card-container>
        <div>
            <pagination-view :total="total" :currentPage="page" @pageChanged="page = $event" />
        </div>
    </div>
</template>
