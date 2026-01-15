<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-800">Quản lý sản phẩm</h1>
      <button 
        @click="openModal()"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
      >
        <span>➕</span>
        <span>Thêm sản phẩm</span>
      </button>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4">
      <input 
        v-model="searchQuery"
        type="text"
        placeholder="Tìm kiếm sản phẩm..."
        class="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      />
      <select 
        v-model="categoryFilter"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
      >
        <option value="">Tất cả danh mục</option>
        <option value="book">📚 Sách</option>
        <option value="food">🍕 Đồ ăn</option>
      </select>
    </div>

    <!-- Products Table -->
    <div class="bg-white rounded-xl shadow-sm overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Sản phẩm</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Danh mục</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Giá</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Tồn kho</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-gray-600">Trạng thái</th>
            <th class="px-6 py-4 text-right text-sm font-semibold text-gray-600">Thao tác</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr 
            v-for="product in filteredProducts" 
            :key="product.id"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <img 
                  :src="product.imageUrl || 'https://via.placeholder.com/50'" 
                  :alt="product.name"
                  class="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <p class="font-medium text-gray-800">{{ product.name }}</p>
                  <p class="text-sm text-gray-500 truncate max-w-[200px]">{{ product.description }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4">
              <span class="px-3 py-1 rounded-full text-sm" :class="product.category === 'book' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'">
                {{ product.category === 'book' ? '📚 Sách' : '🍕 Đồ ăn' }}
              </span>
            </td>
            <td class="px-6 py-4 font-medium text-gray-800">{{ formatPrice(product.price) }}</td>
            <td class="px-6 py-4 text-gray-600">{{ product.stock }}</td>
            <td class="px-6 py-4">
              <span 
                class="px-3 py-1 rounded-full text-sm"
                :class="product.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'"
              >
                {{ product.active ? 'Đang bán' : 'Tạm ẩn' }}
              </span>
            </td>
            <td class="px-6 py-4 text-right">
              <button 
                @click="openModal(product)"
                class="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                title="Sửa"
              >
                ✏️
              </button>
              <button 
                @click="handleDelete(product.id)"
                class="p-2 text-gray-600 hover:text-red-600 transition-colors"
                title="Xóa"
              >
                🗑️
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="filteredProducts.length === 0" class="text-center py-12 text-gray-500">
        Không có sản phẩm nào
      </div>
    </div>

    <!-- Product Modal -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center">
      <div class="absolute inset-0 bg-black/50" @click="closeModal"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 m-4">
        <h3 class="text-xl font-semibold text-gray-800 mb-6">
          {{ editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới' }}
        </h3>
        
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm</label>
            <input 
              v-model="form.name"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
            <textarea 
              v-model="form.description"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            ></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Danh mục</label>
              <select 
                v-model="form.category"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="book">📚 Sách</option>
                <option value="food">🍕 Đồ ăn</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giá (VND)</label>
              <input 
                v-model.number="form.price"
                type="number"
                min="0"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tồn kho</label>
              <input 
                v-model.number="form.stock"
                type="number"
                min="0"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">URL hình ảnh</label>
              <input 
                v-model="form.imageUrl"
                type="url"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                placeholder="https://..."
              />
            </div>
          </div>

          <div class="flex items-center gap-2">
            <input 
              v-model="form.active"
              type="checkbox"
              id="active"
              class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label for="active" class="text-sm text-gray-700">Hiển thị sản phẩm</label>
          </div>

          <div class="flex justify-end gap-3 pt-4">
            <button 
              type="button"
              @click="closeModal"
              class="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Hủy
            </button>
            <button 
              type="submit"
              :disabled="submitting"
              class="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {{ submitting ? 'Đang lưu...' : 'Lưu' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductsStore } from '~/stores/products';
import type { Product } from '@shared/types';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const productsStore = useProductsStore();

const searchQuery = ref('');
const categoryFilter = ref('');
const showModal = ref(false);
const editingProduct = ref<Product | null>(null);
const submitting = ref(false);

const form = ref({
  name: '',
  description: '',
  category: 'book' as 'book' | 'food',
  price: 0,
  stock: 0,
  imageUrl: '',
  active: true
});

onMounted(() => {
  productsStore.fetchProducts();
});

const filteredProducts = computed(() => {
  return productsStore.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = !categoryFilter.value || p.category === categoryFilter.value;
    return matchesSearch && matchesCategory;
  });
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const openModal = (product?: Product) => {
  if (product) {
    editingProduct.value = product;
    form.value = {
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
      active: product.active
    };
  } else {
    editingProduct.value = null;
    form.value = {
      name: '',
      description: '',
      category: 'book',
      price: 0,
      stock: 0,
      imageUrl: '',
      active: true
    };
  }
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editingProduct.value = null;
};

const handleSubmit = async () => {
  submitting.value = true;
  try {
    if (editingProduct.value) {
      await productsStore.updateProduct(editingProduct.value.id, form.value);
    } else {
      await productsStore.addProduct(form.value);
    }
    closeModal();
  } catch (err) {
    console.error(err);
  } finally {
    submitting.value = false;
  }
};

const handleDelete = async (id: string) => {
  if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
    await productsStore.deleteProduct(id);
  }
};
</script>
