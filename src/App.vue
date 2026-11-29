<template>
  <v-app>
    <v-app-bar color="blue" density="comfortable">
      <v-container class="d-flex align-center py-0" max-width="1200">
        <v-app-bar-title
          class="font-weight-bold cursor-pointer"
          @click="$router.push('/')"
        >
          <v-icon class="mr-2" icon="mdi-rocket-launch" />
          Allo SpaceX Explore
        </v-app-bar-title>
      </v-container>
    </v-app-bar>
    <v-main class="bg-grey-lighten-4">
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts"></script>
