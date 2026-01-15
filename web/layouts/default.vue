<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white shadow-sm">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2">
            <span class="text-2xl">🏪</span>
            <span class="text-xl font-bold bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              TapHoaStore
            </span>
          </NuxtLink>

          <!-- Navigation -->
          <nav class="hidden md:flex items-center gap-6">
            <NuxtLink 
              to="/" 
              class="text-gray-600 hover:text-primary-600 transition-colors font-medium"
            >
              Trang chủ
            </NuxtLink>
            <NuxtLink 
              to="/products?category=book" 
              class="text-gray-600 hover:text-primary-600 transition-colors font-medium"
            >
              📚 Sách
            </NuxtLink>
            <NuxtLink 
              to="/products?category=food" 
              class="text-gray-600 hover:text-primary-600 transition-colors font-medium"
            >
              🍕 Đồ ăn
            </NuxtLink>
          </nav>

          <!-- Actions -->
          <div class="flex items-center gap-4">
            <!-- Search -->
            <button 
              @click="showSearch = true"
              class="p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              🔍
            </button>
            
            <!-- Cart -->
            <NuxtLink to="/cart" class="relative p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <span class="text-xl">🛒</span>
              <span 
                v-if="cartCount > 0"
                class="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center"
              >
                {{ cartCount }}
              </span>
            </NuxtLink>

            <!-- Auth -->
            <NuxtLink 
              v-if="!isAuthenticated"
              to="/login"
              class="hidden md:block px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium"
            >
              Đăng nhập
            </NuxtLink>
            <div v-else class="flex items-center gap-2">
              <span class="text-sm text-gray-600">{{ userEmail }}</span>
              <button 
                @click="logout"
                class="p-2 text-gray-600 hover:text-red-600 transition-colors"
                title="Đăng xuất"
              >
                🚪
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Search Modal -->
    <div v-if="showSearch" class="fixed inset-0 z-50 flex items-start justify-center pt-20">
      <div class="absolute inset-0 bg-black/50" @click="showSearch = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 p-4">
        <input 
          v-model="searchQuery"
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          class="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          @keyup.enter="handleSearch"
          autofocus
        />
        <button 
          @click="handleSearch"
          class="absolute right-6 top-1/2 -translate-y-1/2 p-2 text-primary-500 hover:text-primary-600"
        >
          🔍
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300 mt-16">
      <div class="container mx-auto px-4 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span>🏪</span> TapHoaStore
            </h3>
            <p class="text-sm text-gray-400">
              Cửa hàng tạp hóa online với các sản phẩm chất lượng cao, giao hàng nhanh chóng.
            </p>
          </div>
          <div>
            <h4 class="font-semibold text-white mb-4">Danh mục</h4>
            <ul class="space-y-2 text-sm">
              <li><NuxtLink to="/products?category=book" class="hover:text-white transition-colors">📚 Sách</NuxtLink></li>
              <li><NuxtLink to="/products?category=food" class="hover:text-white transition-colors">🍕 Đồ ăn</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-white mb-4">Hỗ trợ</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="hover:text-white transition-colors">Hướng dẫn mua hàng</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Chính sách đổi trả</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-white mb-4">Liên hệ</h4>
            <ul class="space-y-2 text-sm">
              <li>📍 123 Đường ABC, Quận XYZ</li>
              <li>📞 0123 456 789</li>
              <li>✉️ hello@taphoastore.vn</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          © 2024 TapHoaStore. All rights reserved.
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart';
import { useAuthStore } from '~/stores/auth';

const cartStore = useCartStore();
const authStore = useAuthStore();
const router = useRouter();

const showSearch = ref(false);
const searchQuery = ref('');

const cartCount = computed(() => cartStore.totalItems);
const isAuthenticated = computed(() => authStore.isAuthenticated);
const userEmail = computed(() => authStore.user?.email || '');

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/products?q=${encodeURIComponent(searchQuery.value)}`);
    showSearch.value = false;
    searchQuery.value = '';
  }
};

const logout = async () => {
  await authStore.logout();
  router.push('/');
};
</script>
