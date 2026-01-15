<template>
  <div class="space-y-6">
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div 
        v-for="stat in stats" 
        :key="stat.label"
        class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">{{ stat.label }}</p>
            <p class="text-2xl font-bold text-gray-800 mt-1">{{ stat.value }}</p>
          </div>
          <div class="w-12 h-12 rounded-lg flex items-center justify-center text-2xl" :class="stat.bgColor">
            {{ stat.icon }}
          </div>
        </div>
        <div class="mt-4 flex items-center text-sm">
          <span :class="stat.change >= 0 ? 'text-green-500' : 'text-red-500'">
            {{ stat.change >= 0 ? '↑' : '↓' }} {{ Math.abs(stat.change) }}%
          </span>
          <span class="text-gray-400 ml-2">so với tháng trước</span>
        </div>
      </div>
    </div>

    <!-- Charts & Tables -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Recent Orders -->
      <div class="bg-white rounded-xl shadow-sm p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">Đơn hàng gần đây</h3>
        <div class="space-y-4">
          <div 
            v-for="order in recentOrders" 
            :key="order.id"
            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <p class="font-medium text-gray-800">#{{ order.id.slice(0, 8) }}</p>
              <p class="text-sm text-gray-500">{{ order.userName || 'Khách hàng' }}</p>
            </div>
            <div class="text-right">
              <p class="font-semibold text-gray-800">{{ formatPrice(order.total) }}</p>
              <span 
                class="text-xs px-2 py-1 rounded-full"
                :class="getStatusClass(order.status)"
              >
                {{ getStatusLabel(order.status) }}
              </span>
            </div>
          </div>
          <div v-if="recentOrders.length === 0" class="text-center py-8 text-gray-500">
            Chưa có đơn hàng nào
          </div>
        </div>
      </div>

      <!-- Top Products -->
      <div class="bg-white rounded-xl shadow-sm p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">Sản phẩm bán chạy</h3>
        <div class="space-y-4">
          <div 
            v-for="(product, index) in topProducts" 
            :key="product.id"
            class="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
          >
            <div class="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
              {{ index + 1 }}
            </div>
            <img 
              :src="product.imageUrl || 'https://via.placeholder.com/50'" 
              :alt="product.name"
              class="w-12 h-12 rounded-lg object-cover"
            />
            <div class="flex-1">
              <p class="font-medium text-gray-800">{{ product.name }}</p>
              <p class="text-sm text-gray-500">{{ product.category === 'book' ? '📚 Sách' : '🍕 Đồ ăn' }}</p>
            </div>
            <p class="font-semibold text-gray-800">{{ formatPrice(product.price) }}</p>
          </div>
          <div v-if="topProducts.length === 0" class="text-center py-8 text-gray-500">
            Chưa có sản phẩm nào
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductsStore } from '~/stores/products';
import { useOrdersStore } from '~/stores/orders';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const productsStore = useProductsStore();
const ordersStore = useOrdersStore();

onMounted(async () => {
  await Promise.all([
    productsStore.fetchProducts(),
    ordersStore.fetchOrders()
  ]);
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const stats = computed(() => [
  { 
    label: 'Tổng doanh thu', 
    value: formatPrice(ordersStore.totalRevenue), 
    icon: '💰', 
    bgColor: 'bg-green-100',
    change: 12.5 
  },
  { 
    label: 'Đơn hàng', 
    value: ordersStore.orders.length, 
    icon: '🛒', 
    bgColor: 'bg-blue-100',
    change: 8.2 
  },
  { 
    label: 'Sản phẩm', 
    value: productsStore.products.length, 
    icon: '📦', 
    bgColor: 'bg-purple-100',
    change: 3.1 
  },
  { 
    label: 'Chờ xử lý', 
    value: ordersStore.pendingOrders.length, 
    icon: '⏳', 
    bgColor: 'bg-orange-100',
    change: -5.4 
  }
]);

const recentOrders = computed(() => ordersStore.orders.slice(0, 5));
const topProducts = computed(() => productsStore.products.slice(0, 5));

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: 'Chờ xác nhận',
    confirmed: 'Đã xác nhận',
    shipping: 'Đang giao',
    delivered: 'Đã giao',
    cancelled: 'Đã hủy'
  };
  return labels[status] || status;
};

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipping: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};
</script>
