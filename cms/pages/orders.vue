<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-800">Quản lý đơn hàng</h1>
      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-500">Tổng: {{ orders.length }} đơn hàng</span>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4">
      <select 
        v-model="statusFilter"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
      >
        <option value="">Tất cả trạng thái</option>
        <option value="pending">⏳ Chờ xác nhận</option>
        <option value="confirmed">✅ Đã xác nhận</option>
        <option value="shipping">🚚 Đang giao</option>
        <option value="delivered">📦 Đã giao</option>
        <option value="cancelled">❌ Đã hủy</option>
      </select>
    </div>

    <!-- Orders List -->
    <div class="space-y-4">
      <div 
        v-for="order in filteredOrders" 
        :key="order.id"
        class="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <!-- Order Header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-100">
          <div class="flex items-center gap-4">
            <div>
              <p class="font-semibold text-gray-800">Đơn hàng #{{ order.id.slice(0, 8) }}</p>
              <p class="text-sm text-gray-500">{{ formatDate(order.createdAt) }}</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <select 
              :value="order.status"
              @change="updateStatus(order.id, ($event.target as HTMLSelectElement).value)"
              class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
            >
              <option value="pending">⏳ Chờ xác nhận</option>
              <option value="confirmed">✅ Đã xác nhận</option>
              <option value="shipping">🚚 Đang giao</option>
              <option value="delivered">📦 Đã giao</option>
              <option value="cancelled">❌ Đã hủy</option>
            </select>
          </div>
        </div>

        <!-- Customer Info -->
        <div class="p-4 bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p class="text-gray-500">Khách hàng</p>
            <p class="font-medium text-gray-800">{{ order.userName || 'N/A' }}</p>
          </div>
          <div>
            <p class="text-gray-500">Điện thoại</p>
            <p class="font-medium text-gray-800">{{ order.phone }}</p>
          </div>
          <div>
            <p class="text-gray-500">Địa chỉ</p>
            <p class="font-medium text-gray-800">{{ order.address }}</p>
          </div>
        </div>

        <!-- Order Items -->
        <div class="p-4">
          <p class="text-sm font-medium text-gray-600 mb-3">Sản phẩm đặt mua:</p>
          <div class="space-y-2">
            <div 
              v-for="item in order.items" 
              :key="item.productId"
              class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
            >
              <div>
                <p class="font-medium text-gray-800">{{ item.productName }}</p>
                <p class="text-sm text-gray-500">{{ formatPrice(item.price) }} x {{ item.quantity }}</p>
              </div>
              <p class="font-semibold text-gray-800">{{ formatPrice(item.price * item.quantity) }}</p>
            </div>
          </div>
          
          <div class="mt-4 pt-4 border-t border-gray-200 flex justify-end">
            <div class="text-right">
              <p class="text-sm text-gray-500">Tổng cộng</p>
              <p class="text-xl font-bold text-primary-600">{{ formatPrice(order.total) }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredOrders.length === 0" class="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
        Không có đơn hàng nào
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useOrdersStore } from '~/stores/orders';
import type { Order } from '@shared/types';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const ordersStore = useOrdersStore();
const statusFilter = ref('');

onMounted(() => {
  ordersStore.fetchOrders();
});

const orders = computed(() => ordersStore.orders);

const filteredOrders = computed(() => {
  if (!statusFilter.value) return orders.value;
  return orders.value.filter(o => o.status === statusFilter.value);
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const formatDate = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
};

const updateStatus = async (orderId: string, status: string) => {
  await ordersStore.updateOrderStatus(orderId, status as Order['status']);
};
</script>
