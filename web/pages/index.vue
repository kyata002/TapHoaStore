<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary-500 via-primary-600 to-accent-600 text-white overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 text-9xl">📚</div>
        <div class="absolute bottom-10 right-10 text-9xl">🍕</div>
      </div>
      <div class="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Cửa hàng tạp hóa<br/>
            <span class="text-primary-200">Online</span> của bạn
          </h1>
          <p class="text-lg md:text-xl text-primary-100 mb-8">
            Sách hay và đồ ăn ngon - Giao hàng nhanh chóng, giá cả phải chăng
          </p>
          <div class="flex flex-wrap gap-4">
            <NuxtLink 
              to="/products?category=book"
              class="px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all shadow-lg"
            >
              📚 Xem sách
            </NuxtLink>
            <NuxtLink 
              to="/products?category=food"
              class="px-8 py-4 bg-primary-700 text-white font-semibold rounded-xl hover:bg-primary-800 transition-all"
            >
              🍕 Xem đồ ăn
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="container mx-auto px-4 py-16">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">Sản phẩm nổi bật</h2>
        <NuxtLink to="/products" class="text-primary-600 hover:text-primary-700 font-medium">
          Xem tất cả →
        </NuxtLink>
      </div>

      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="i in 4" :key="i" class="bg-gray-200 rounded-xl h-64 animate-pulse"></div>
      </div>

      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in featuredProducts" 
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- Categories -->
    <section class="bg-gray-100 py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">Danh mục sản phẩm</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NuxtLink 
            to="/products?category=book"
            class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 p-8 text-white hover:scale-[1.02] transition-transform"
          >
            <div class="relative z-10">
              <span class="text-5xl mb-4 block">📚</span>
              <h3 class="text-2xl font-bold mb-2">Sách</h3>
              <p class="text-blue-100">{{ booksCount }} sản phẩm</p>
            </div>
            <div class="absolute -bottom-4 -right-4 text-9xl opacity-20">📖</div>
          </NuxtLink>

          <NuxtLink 
            to="/products?category=food"
            class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 p-8 text-white hover:scale-[1.02] transition-transform"
          >
            <div class="relative z-10">
              <span class="text-5xl mb-4 block">🍕</span>
              <h3 class="text-2xl font-bold mb-2">Đồ ăn</h3>
              <p class="text-orange-100">{{ foodsCount }} sản phẩm</p>
            </div>
            <div class="absolute -bottom-4 -right-4 text-9xl opacity-20">🍔</div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="container mx-auto px-4 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="text-center p-6">
          <div class="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
            🚚
          </div>
          <h3 class="font-semibold text-gray-800 mb-2">Giao hàng nhanh</h3>
          <p class="text-gray-600 text-sm">Giao hàng trong 24h tại nội thành</p>
        </div>
        <div class="text-center p-6">
          <div class="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
            ✅
          </div>
          <h3 class="font-semibold text-gray-800 mb-2">Sản phẩm chất lượng</h3>
          <p class="text-gray-600 text-sm">100% sản phẩm chính hãng</p>
        </div>
        <div class="text-center p-6">
          <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
            💳
          </div>
          <h3 class="font-semibold text-gray-800 mb-2">Thanh toán dễ dàng</h3>
          <p class="text-gray-600 text-sm">Nhiều hình thức thanh toán</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useProductsStore } from '~/stores/products';
import { useCartStore } from '~/stores/cart';

const productsStore = useProductsStore();
const cartStore = useCartStore();

const loading = ref(true);

onMounted(async () => {
  cartStore.loadFromStorage();
  await productsStore.fetchProducts();
  loading.value = false;
});

const featuredProducts = computed(() => productsStore.products.slice(0, 8));
const booksCount = computed(() => productsStore.books.length);
const foodsCount = computed(() => productsStore.foods.length);
</script>
