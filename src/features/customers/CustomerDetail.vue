<script setup lang="ts">

import { onMounted, ref } from 'vue';
import type { ICustomer } from '@/models/customer';
import RentalDetail from '../rental/RentalDetail.vue';
const url = import.meta.env.VITE_API_URL

const customer = ref<ICustomer>();
const customerUrl = `${url}/customers`;
const id = Number((window.location.pathname).split('/').pop());

onMounted(async () => {
    const response = await fetch(`${customerUrl}/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    customer.value = result;
});
</script>

<template>
    <div class="d-flex-center">
        <div class=" box-shadow border-radius p-2 m-2">
            <div class="detail">
                <h2>Customer Detail</h2>
                <p><strong>First Name:</strong> {{ customer?.firstName }}</p>
                <p><strong>Last Name:</strong> {{ customer?.lastName }}</p>
                <p><strong>Customer ID:</strong> {{ customer?.customerId }}</p>
                <p><strong>Email:</strong> {{ customer?.email }}</p>
                <p><strong>Active:</strong> {{ customer?.active ? 'Yes' : 'No' }}</p>
                <p><strong>Address:</strong> </p>
                <span>
                    <ul class="address">
                        <li>{{ customer?.address?.address }}</li>
                        <li>{{ customer?.address?.district }}</li>
                        <li>{{ customer?.address?.city }}</li>
                        <li>Postal Code: {{ customer?.address?.postalCode }}</li>
                        <li>Phone: {{ customer?.address?.phone }}</li>
                    </ul>
                </span>
            </div>
            <div v-if="customer?.customerId">
                <rental-detail :id="customer?.customerId!" />
            </div>

        </div>
    </div>
</template>

<style>
.address {
    margin-top: -2.2rem;
    list-style-type: none;
    text-indent: 7.8rem;

}

.detail strong {
    display: inline-block;
    min-width: 10rem;
}
</style>