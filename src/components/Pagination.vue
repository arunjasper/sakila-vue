<script setup lang="ts">
defineOptions({
    name: 'PaginationView'
})

/*
const emit = defineEmits<{
    (e: 'pageChanged', value: number): void;
}>(); */
const emit = defineEmits(['pageChanged']);

import { computed, toRef } from 'vue';
const props = defineProps<{
    total: number;
    currentPage: number;
}>();
const currentPage = toRef(props, 'currentPage');
const total = toRef(props, 'total');

const pages = computed(() => {
    const pagesArray = [];
    let startPage = 1, endPage = 8
    if (currentPage.value > 7) {
        startPage = currentPage.value - 6
        endPage = (total.value === currentPage.value) ? currentPage.value : currentPage.value + 1
    }
    for (let i = startPage; i <= endPage; i++) {
        // if(this.currentPage() > i - 6 && this.currentPage() < i+5 )
        pagesArray.push(i);
    }
    return pagesArray;
});

function pageClick(page: number) {
    if (page !== currentPage.value) {
        emit('pageChanged', page);
    }
}
</script>

<template>
    <ul class="pagination">
        <li><a @click="pageClick(1)">&laquo;</a></li>
        <li v-if="currentPage > 7"><span class="dot">...</span></li>
        <template v-for="(page, index) in pages" v-bind:key="page">
            <li><a :class="{ active: page === currentPage }" @click="pageClick(page)">{{ page }}</a></li>
            <li v-if="index === 7" class="dot">...</li>
        </template>
        <li><a @click="pageClick(total)">&raquo;</a></li>
    </ul>
</template>

<style scoped>
.pagination {
    display: flex;
    justify-content: center;
    list-style: none;
    /* remove list bullets */
    padding: 0px;
    margin: 0px;
}

.pagination li a {
    display: block;
    /* let links fill the list item */
    padding: 12px;
    min-width: 18px;
    text-decoration: none;
    text-align: center;
    border: 2px solid rgb(201, 192, 192);
    color: black;
    margin: 0 4px;
    border-radius: 50px;
    cursor: pointer;
    /* add rounded borders */
}

.pagination li a.active {
    background-color: rgb(16, 99, 135);
    color: white;
}

.dot {
    font-size: 26px;
    font-weight: 900;
    text-align: bottom;
}
</style>