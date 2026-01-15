<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-primary-700 to-primary-900 shadow-xl">
      <div class="flex h-16 items-center justify-center border-b border-primary-600">
        <h1 class="text-xl font-bold text-white">🏪 TapHoaStore</h1>
      </div>
      
      <nav class="mt-6 px-4">
        <NuxtLink 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ 'nav-link-active': $route.path === item.path }"
        >
          <span class="text-xl">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <div class="absolute bottom-0 left-0 right-0 p-4">
        <button 
          @click="logout"
          class="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-primary-200 hover:bg-primary-600 transition-colors"
        >
          <span class="text-xl">🚪</span>
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="ml-64">
      <!-- Top bar -->
      <header class="sticky top-0 z-40 flex h-16 items-center justify-between bg-white px-6 shadow-sm">
        <h2 class="text-lg font-semibold text-gray-800">{{ pageTitle }}</h2>
        <div class="flex items-center gap-4">
          <span class="text-sm text-gray-600">{{ userEmail }}</span>
          <div class="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium">
            {{ userInitial }}
          </div>
        </div>
      </header>

      <!-- Page content -->
      <div class="p-6">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth';

const route = useRoute();
const authStore = useAuthStore();

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/products', label: 'Sản phẩm', icon: '📦' },
  { path: '/orders', label: 'Đơn hàng', icon: '🛒' },
  { path: '/users', label: 'Người dùng', icon: '👥' }
];

const pageTitle = computed(() => {
  const item = menuItems.find(i => i.path === route.path);
  return item?.label || 'Dashboard';
});

const userEmail = computed(() => authStore.user?.email || '');
const userInitial = computed(() => userEmail.value.charAt(0).toUpperCase());

const logout = async () => {
  await authStore.logout();
  navigateTo('/login');
};
</script>

<style scoped>
.nav-link {
  @apply flex items-center gap-3 rounded-lg px-4 py-3 text-primary-200 hover:bg-primary-600 transition-colors mb-1;
}
.nav-link-active {
  @apply bg-primary-600 text-white;
}
</style>
