<script setup lang="ts">

import PaginationView from '@/components/Pagination.vue';
import { ref, watch } from 'vue';
import type { ICustomer } from '@/models/customer';
const url = import.meta.env.VITE_API_URL
const page = ref(1);
const total = ref(0);
const customers = ref<ICustomer[]>([]);
const loading = ref(true);
const error = ref('');

const customerUrl = `${url}/customers`;

watch(page, async (newPage) => {
    loading.value = true;
    try {
        const response = await fetch(`${customerUrl}?page=${newPage}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        customers.value = result.data;
        total.value = result.totalPages;
        error.value = '';
    } catch (err: unknown) {
        if (err instanceof Error)
            error.value = err.message;
        else
            error.value = 'An unknown error occurred';
        customers.value = [];
    } finally {
        loading.value = false;
    }
}, { immediate: true });
</script>

<template>
    <div class="d-flex-center">
        <div>
            <div v-if="loading">Loading...</div>
            <div v-if="error">{{ error }}</div>
            <h2>Customers</h2>
            <table class="styled-table">
                <thead>
                    <tr>
                        <th>Customer Id</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="customer of customers" :key="customer.customerId">
                        <td>{{ customer.customerId }}</td>
                        <td>{{ customer.firstName }}</td>
                        <td>{{ customer.lastName }}</td>
                        <td>{{ customer.email }}</td>
                        <td>
                            <router-link :to="`/customers/${customer.customerId}`" custom v-slot="{ navigate }">
                                <a class="button" @click="navigate" role="link">View</a>
                            </router-link>
                        </td>
                    </tr>
                    <tr>
                        <td colspan="5">
                            <pagination-view :total="total" :currentPage="page" @pageChanged="page = $event" />
                        </td>
                    </tr>
                </tbody>
            </table>

        </div>
    </div>
</template>
