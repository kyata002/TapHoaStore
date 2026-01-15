<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Breadcrumb -->
    <nav class="text-sm mb-6">
      <NuxtLink to="/" class="text-gray-500 hover:text-primary-600">Trang chủ</NuxtLink>
      <span class="mx-2 text-gray-400">/</span>
      <NuxtLink to="/products" class="text-gray-500 hover:text-primary-600">Sản phẩm</NuxtLink>
      <span class="mx-2 text-gray-400">/</span>
      <span class="text-gray-800">{{ product?.name || 'Chi tiết' }}</span>
    </nav>

    <!-- Loading -->
    <div v-if="loading" class="animate-pulse">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-200 rounded-2xl aspect-square"></div>
        <div class="space-y-4">
          <div class="h-8 bg-gray-200 rounded w-3/4"></div>
          <div class="h-6 bg-gray-200 rounded w-1/4"></div>
          <div class="h-24 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>

    <!-- Product Detail -->
    <div v-else-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Image -->
      <div class="relative">
        <img 
          :src="product.imageUrl || 'https://via.placeholder.com/600'" 
          :alt="product.name"
          class="w-full rounded-2xl shadow-lg"
        />
        <span 
          class="absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium"
          :class="product.category === 'book' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'"
        >
          {{ product.category === 'book' ? '📚 Sách' : '🍕 Đồ ăn' }}
        </span>
      </div>

      <!-- Info -->
      <div>
        <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ product.name }}</h1>
        
        <p class="text-3xl font-bold text-primary-600 mb-6">{{ formatPrice(product.price) }}</p>
        
        <div class="flex items-center gap-4 mb-6">
          <span 
            class="px-3 py-1 rounded-full text-sm"
            :class="product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
          >
            {{ product.stock > 0 ? `Còn ${product.stock} sản phẩm` : 'Hết hàng' }}
          </span>
        </div>

        <p class="text-gray-600 mb-8 leading-relaxed">{{ product.description }}</p>

        <!-- Quantity -->
        <div class="flex items-center gap-4 mb-6">
          <span class="text-gray-700 font-medium">Số lượng:</span>
          <div class="flex items-center border border-gray-300 rounded-lg">
            <button 
              @click="decreaseQuantity"
              class="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
            >
              −
            </button>
            <span class="px-4 py-2 font-medium">{{ quantity }}</span>
            <button 
              @click="increaseQuantity"
              class="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap gap-4">
          <button 
            @click="addToCart"
            :disabled="product.stock === 0"
            class="flex-1 px-8 py-4 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🛒 Thêm vào giỏ hàng
          </button>
          <button 
            @click="buyNow"
            :disabled="product.stock === 0"
            class="flex-1 px-8 py-4 bg-gray-800 text-white font-semibold rounded-xl hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ⚡ Mua ngay
          </button>
        </div>

        <!-- Added notification -->
        <div 
          v-if="showNotification"
          class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 flex items-center gap-2"
        >
          ✅ Đã thêm vào giỏ hàng!
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center py-16">
      <div class="text-6xl mb-4">😕</div>
      <h3 class="text-xl font-semibold text-gray-800 mb-2">Không tìm thấy sản phẩm</h3>
      <NuxtLink to="/products" class="text-primary-600 hover:underline">
        ← Quay lại danh sách sản phẩm
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductsStore } from '~/stores/products';
import { useCartStore } from '~/stores/cart';

const route = useRoute();
const router = useRouter();
const productsStore = useProductsStore();
const cartStore = useCartStore();

const loading = ref(true);
const quantity = ref(1);
const showNotification = ref(false);

const product = computed(() => productsStore.getById(route.params.id as string));

onMounted(async () => {
  await productsStore.fetchProducts();
  loading.value = false;
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const increaseQuantity = () => {
  if (product.value && quantity.value < product.value.stock) {
    quantity.value++;
  }
};

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--;
  }
};

const addToCart = () => {
  if (product.value) {
    cartStore.addItem(product.value, quantity.value);
    showNotification.value = true;
    setTimeout(() => {
      showNotification.value = false;
    }, 3000);
  }
};

const buyNow = () => {
  if (product.value) {
    cartStore.addItem(product.value, quantity.value);
    router.push('/cart');
  }
};
</script>
