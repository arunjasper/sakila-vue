<script setup lang="ts"></script>

<template>
  <div class="menu d-flex">
    <img src="./assets/logo.jpeg" />
    <nav class="w-100">
      <ul>
        <li> <router-link to="/">Home</router-link> </li>
        <li> <router-link to="/movies">Movies</router-link> </li>
        <li> <router-link to="/customers">Customers</router-link></li>
        <li> <router-link to="/actors">Actors</router-link></li>
      </ul>
    </nav>
  </div>
  <div class="parent-container">
    <router-view />
  </div>
</template>

<style scoped></style>
