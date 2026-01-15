<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2">
          <span class="text-4xl">🏪</span>
          <span class="text-2xl font-bold bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            TapHoaStore
          </span>
        </NuxtLink>
      </div>

      <!-- Tabs -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div class="flex border-b border-gray-100">
          <button 
            @click="mode = 'login'"
            class="flex-1 py-4 text-center font-medium transition-colors"
            :class="mode === 'login' ? 'text-primary-600 bg-primary-50' : 'text-gray-500 hover:text-gray-700'"
          >
            Đăng nhập
          </button>
          <button 
            @click="mode = 'register'"
            class="flex-1 py-4 text-center font-medium transition-colors"
            :class="mode === 'register' ? 'text-primary-600 bg-primary-50' : 'text-gray-500 hover:text-gray-700'"
          >
            Đăng ký
          </button>
        </div>

        <div class="p-6">
          <!-- Login Form -->
          <form v-if="mode === 'login'" @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                v-model="loginForm.email"
                type="email"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
              <input 
                v-model="loginForm.password"
                type="password"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {{ error }}
            </div>

            <button 
              type="submit"
              :disabled="loading"
              class="w-full py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
            >
              {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
            </button>
          </form>

          <!-- Register Form -->
          <form v-else @submit.prevent="handleRegister" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
              <input 
                v-model="registerForm.name"
                type="text"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Nguyễn Văn A"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                v-model="registerForm.email"
                type="email"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
              <input 
                v-model="registerForm.password"
                type="password"
                required
                minlength="6"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Tối thiểu 6 ký tự"
              />
            </div>

            <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {{ error }}
            </div>

            <button 
              type="submit"
              :disabled="loading"
              class="w-full py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
            >
              {{ loading ? 'Đang đăng ký...' : 'Đăng ký' }}
            </button>
          </form>
        </div>
      </div>

      <p class="text-center text-gray-500 text-sm mt-6">
        <NuxtLink to="/" class="text-primary-600 hover:underline">
          ← Quay lại trang chủ
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth';

definePageMeta({
  layout: false
});

const authStore = useAuthStore();
const router = useRouter();

const mode = ref<'login' | 'register'>('login');
const loading = ref(false);
const error = ref('');

const loginForm = ref({
  email: '',
  password: ''
});

const registerForm = ref({
  name: '',
  email: '',
  password: ''
});

const handleLogin = async () => {
  loading.value = true;
  error.value = '';

  const success = await authStore.login(loginForm.value.email, loginForm.value.password);
  
  if (success) {
    router.push('/');
  } else {
    error.value = authStore.error || 'Đăng nhập thất bại';
  }
  
  loading.value = false;
};

const handleRegister = async () => {
  loading.value = true;
  error.value = '';

  const success = await authStore.register(
    registerForm.value.email, 
    registerForm.value.password,
    registerForm.value.name
  );
  
  if (success) {
    router.push('/');
  } else {
    error.value = authStore.error || 'Đăng ký thất bại';
  }
  
  loading.value = false;
};
</script>
