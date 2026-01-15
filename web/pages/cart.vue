<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-8">🛒 Giỏ hàng</h1>

    <div v-if="cartStore.isEmpty" class="text-center py-16">
      <div class="text-6xl mb-4">🛒</div>
      <h3 class="text-xl font-semibold text-gray-800 mb-2">Giỏ hàng trống</h3>
      <p class="text-gray-500 mb-6">Hãy thêm sản phẩm vào giỏ hàng</p>
      <NuxtLink 
        to="/products"
        class="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
      >
        Tiếp tục mua sắm
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Cart Items -->
      <div class="lg:col-span-2 space-y-4">
        <div 
          v-for="item in cartStore.items" 
          :key="item.product.id"
          class="bg-white rounded-xl shadow-sm p-4 flex gap-4"
        >
          <NuxtLink :to="`/products/${item.product.id}`" class="shrink-0">
            <img 
              :src="item.product.imageUrl || 'https://via.placeholder.com/100'" 
              :alt="item.product.name"
              class="w-24 h-24 rounded-lg object-cover"
            />
          </NuxtLink>
          
          <div class="flex-1">
            <NuxtLink 
              :to="`/products/${item.product.id}`"
              class="font-semibold text-gray-800 hover:text-primary-600 transition-colors"
            >
              {{ item.product.name }}
            </NuxtLink>
            <p class="text-primary-600 font-bold mt-1">{{ formatPrice(item.product.price) }}</p>
            
            <div class="flex items-center justify-between mt-4">
              <div class="flex items-center border border-gray-300 rounded-lg">
                <button 
                  @click="updateQuantity(item.product.id, item.quantity - 1)"
                  class="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <span class="px-3 py-1 font-medium">{{ item.quantity }}</span>
                <button 
                  @click="updateQuantity(item.product.id, item.quantity + 1)"
                  class="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
              
              <button 
                @click="removeItem(item.product.id)"
                class="text-red-500 hover:text-red-600 transition-colors"
              >
                🗑️ Xóa
              </button>
            </div>
          </div>
          
          <div class="text-right">
            <p class="font-bold text-gray-800">{{ formatPrice(item.product.price * item.quantity) }}</p>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-xl shadow-sm p-6 sticky top-24">
          <h3 class="font-semibold text-gray-800 mb-4">Tóm tắt đơn hàng</h3>
          
          <div class="space-y-3 text-sm">
            <div class="flex justify-between text-gray-600">
              <span>Số lượng sản phẩm</span>
              <span>{{ cartStore.totalItems }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Tạm tính</span>
              <span>{{ formatPrice(cartStore.totalPrice) }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Phí vận chuyển</span>
              <span class="text-green-600">Miễn phí</span>
            </div>
          </div>
          
          <div class="border-t border-gray-200 mt-4 pt-4">
            <div class="flex justify-between font-bold text-lg">
              <span>Tổng cộng</span>
              <span class="text-primary-600">{{ formatPrice(cartStore.totalPrice) }}</span>
            </div>
          </div>
          
          <NuxtLink 
            to="/checkout"
            class="block w-full mt-6 px-6 py-3 bg-primary-500 text-white text-center font-semibold rounded-lg hover:bg-primary-600 transition-colors"
          >
            Thanh toán
          </NuxtLink>
          
          <NuxtLink 
            to="/products"
            class="block w-full mt-3 px-6 py-3 text-gray-600 text-center hover:text-primary-600 transition-colors"
          >
            ← Tiếp tục mua sắm
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart';

const cartStore = useCartStore();

onMounted(() => {
  cartStore.loadFromStorage();
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const updateQuantity = (productId: string, quantity: number) => {
  cartStore.updateQuantity(productId, quantity);
};

const removeItem = (productId: string) => {
  cartStore.removeItem(productId);
};
</script>
