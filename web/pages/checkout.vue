<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-8">📝 Thanh toán</h1>

    <!-- Empty Cart Redirect -->
    <div v-if="cartStore.isEmpty" class="text-center py-16">
      <p class="text-gray-500 mb-4">Giỏ hàng của bạn đang trống</p>
      <NuxtLink 
        to="/products"
        class="text-primary-600 hover:underline"
      >
        ← Quay lại mua sắm
      </NuxtLink>
    </div>

    <!-- Order Success -->
    <div v-else-if="orderSuccess" class="text-center py-16">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">Đặt hàng thành công!</h2>
      <p class="text-gray-600 mb-6">Cảm ơn bạn đã mua hàng. Chúng tôi sẽ liên hệ sớm nhất.</p>
      <NuxtLink 
        to="/"
        class="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
      >
        Về trang chủ
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Checkout Form -->
      <div>
        <div class="bg-white rounded-xl shadow-sm p-6">
          <h3 class="font-semibold text-gray-800 mb-6">Thông tin giao hàng</h3>
          
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Họ và tên *</label>
              <input 
                v-model="form.name"
                type="text"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Nguyễn Văn A"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
              <input 
                v-model="form.phone"
                type="tel"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="0123 456 789"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                v-model="form.email"
                type="email"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Địa chỉ giao hàng *</label>
              <textarea 
                v-model="form.address"
                required
                rows="3"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố"
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
              <textarea 
                v-model="form.note"
                rows="2"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Ghi chú cho đơn hàng (không bắt buộc)"
              ></textarea>
            </div>

            <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {{ error }}
            </div>

            <button 
              type="submit"
              :disabled="submitting"
              class="w-full py-4 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
            >
              {{ submitting ? 'Đang xử lý...' : 'Đặt hàng' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Order Summary -->
      <div>
        <div class="bg-white rounded-xl shadow-sm p-6 sticky top-24">
          <h3 class="font-semibold text-gray-800 mb-4">Đơn hàng của bạn</h3>
          
          <div class="space-y-3 mb-6">
            <div 
              v-for="item in cartStore.items" 
              :key="item.product.id"
              class="flex gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <img 
                :src="item.product.imageUrl || 'https://via.placeholder.com/60'" 
                :alt="item.product.name"
                class="w-16 h-16 rounded-lg object-cover"
              />
              <div class="flex-1">
                <p class="font-medium text-gray-800 text-sm">{{ item.product.name }}</p>
                <p class="text-gray-500 text-sm">x{{ item.quantity }}</p>
              </div>
              <p class="font-semibold text-gray-800">{{ formatPrice(item.product.price * item.quantity) }}</p>
            </div>
          </div>
          
          <div class="border-t border-gray-200 pt-4 space-y-2">
            <div class="flex justify-between text-gray-600">
              <span>Tạm tính</span>
              <span>{{ formatPrice(cartStore.totalPrice) }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Phí vận chuyển</span>
              <span class="text-green-600">Miễn phí</span>
            </div>
            <div class="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
              <span>Tổng cộng</span>
              <span class="text-primary-600">{{ formatPrice(cartStore.totalPrice) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { useCartStore } from '~/stores/cart';
import { useAuthStore } from '~/stores/auth';

const cartStore = useCartStore();
const authStore = useAuthStore();

const form = ref({
  name: '',
  phone: '',
  email: '',
  address: '',
  note: ''
});

const submitting = ref(false);
const error = ref('');
const orderSuccess = ref(false);

onMounted(() => {
  cartStore.loadFromStorage();
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const handleSubmit = async () => {
  submitting.value = true;
  error.value = '';

  try {
    const { $firebase } = useNuxtApp();
    
    const orderData = {
      userId: authStore.user?.uid || 'guest',
      userName: form.value.name,
      items: cartStore.items.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      })),
      total: cartStore.totalPrice,
      status: 'pending',
      address: form.value.address,
      phone: form.value.phone,
      email: form.value.email,
      note: form.value.note,
      createdAt: Timestamp.now()
    };

    await addDoc(collection($firebase.db, 'orders'), orderData);
    
    cartStore.clearCart();
    orderSuccess.value = true;
  } catch (err: any) {
    error.value = err.message || 'Đặt hàng thất bại. Vui lòng thử lại.';
  } finally {
    submitting.value = false;
  }
};
</script>
