<template>
  <div class="flex items-center justify-center min-h-screen">
    <NuxtLink to="/dashboard" class="text-primary-600 hover:text-primary-700">
      Chuyển đến Dashboard →
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
});

// Redirect to dashboard or login
const authStore = useAuthStore();
import { useAuthStore } from '~/stores/auth';

onMounted(() => {
  if (authStore.isAuthenticated) {
    navigateTo('/dashboard');
  } else {
    navigateTo('/login');
  }
});
</script>
