<template>
  <NuxtLink 
    :to="`/products/${product.id}`"
    class="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden"
  >
    <div class="relative aspect-square overflow-hidden bg-gray-100">
      <img 
        :src="product.imageUrl || 'https://via.placeholder.com/300'" 
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      />
      <span 
        class="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium"
        :class="product.category === 'book' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'"
      >
        {{ product.category === 'book' ? '📚 Sách' : '🍕 Đồ ăn' }}
      </span>
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-gray-800 group-hover:text-primary-600 transition-colors line-clamp-2 mb-2">
        {{ product.name }}
      </h3>
      <p class="text-lg font-bold text-primary-600">{{ formatPrice(product.price) }}</p>
      <button 
        @click.prevent="addToCart"
        class="w-full mt-3 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium"
      >
        🛒 Thêm vào giỏ
      </button>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '@shared/types';
import { useCartStore } from '~/stores/cart';

const props = defineProps<{
  product: Product;
}>();

const cartStore = useCartStore();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const addToCart = () => {
  cartStore.addItem(props.product);
};
</script>
