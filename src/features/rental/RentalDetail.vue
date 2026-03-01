<script setup lang="ts">
import type { IRental } from '@/models/rental';
import { onMounted, ref, toRef } from 'vue';

const url = import.meta.env.VITE_API_URL
const rentals = ref<IRental[]>();
const rentalUrl = `${url}/rentals/customer`;

const props = defineProps<{ id: number }>();
const customerId = toRef(props, 'id')

onMounted(async () => {
    const response = await fetch(`${rentalUrl}/${customerId.value}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    rentals.value = result;
});
</script>

<template>
    <div class="container">
        <h2>Rental Detail</h2>
        <table class="styled-table">
            <thead>
                <tr>
                    <th>Rental Id</th>
                    <th>Movie</th>
                    <th>Rental Date</th>
                    <th>Return Date</th>
                    <th>Staff Name</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="rental in rentals" :key="rental.rentalId">
                    <td>{{ rental?.rentalId }}</td>
                    <td>{{ rental?.title }}</td>
                    <td>{{ rental?.rentalDate }}</td>
                    <td>{{ rental?.returnDate }}</td>
                    <td>{{ rental?.staffFirstName + " " + rental?.staffLastName }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>