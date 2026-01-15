<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-800">Quản lý người dùng</h1>
      <span class="text-sm text-gray-500">Tổng: {{ users.length }} người dùng</span>
    </div>

    <!-- Users Table -->
    <div class="bg-white rounded-xl shadow-sm overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Người dùng</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Điện thoại</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Địa chỉ</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Vai trò</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Ngày tham gia</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr 
            v-for="user in users" 
            :key="user.id"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-semibold">
                  {{ user.name?.charAt(0) || user.email.charAt(0).toUpperCase() }}
                </div>
                <div>
                  <p class="font-medium text-gray-800">{{ user.name || 'N/A' }}</p>
                  <p class="text-sm text-gray-500">{{ user.email }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 text-gray-600">{{ user.phone || 'N/A' }}</td>
            <td class="px-6 py-4 text-gray-600 max-w-[200px] truncate">{{ user.address || 'N/A' }}</td>
            <td class="px-6 py-4">
              <span 
                class="px-3 py-1 rounded-full text-sm"
                :class="user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'"
              >
                {{ user.role === 'admin' ? '👑 Admin' : '👤 Khách hàng' }}
              </span>
            </td>
            <td class="px-6 py-4 text-gray-600">{{ formatDate(user.createdAt) }}</td>
          </tr>
        </tbody>
      </table>

      <div v-if="users.length === 0" class="text-center py-12 text-gray-500">
        Chưa có người dùng nào
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import type { User } from '@shared/types';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const users = ref<User[]>([]);

onMounted(async () => {
  const { $firebase } = useNuxtApp();
  const q = query(collection($firebase.db, 'users'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  
  users.value = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate() || new Date()
  })) as User[];
});

const formatDate = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
};
</script>
