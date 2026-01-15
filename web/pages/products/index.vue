<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Breadcrumb -->
    <nav class="text-sm mb-6">
      <NuxtLink to="/" class="text-gray-500 hover:text-primary-600">Trang chủ</NuxtLink>
      <span class="mx-2 text-gray-400">/</span>
      <span class="text-gray-800">Sản phẩm</span>
      <span v-if="categoryFilter" class="mx-2 text-gray-400">/</span>
      <span v-if="categoryFilter" class="text-gray-800">{{ categoryFilter === 'book' ? 'Sách' : 'Đồ ăn' }}</span>
    </nav>

    <div class="flex flex-col md:flex-row gap-8">
      <!-- Sidebar Filters -->
      <aside class="w-full md:w-64 shrink-0">
        <div class="bg-white rounded-xl shadow-sm p-6 sticky top-24">
          <h3 class="font-semibold text-gray-800 mb-4">Bộ lọc</h3>
          
          <!-- Category -->
          <div class="mb-6">
            <h4 class="text-sm font-medium text-gray-600 mb-3">Danh mục</h4>
            <div class="space-y-2">
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="category" 
                  value="" 
                  v-model="categoryFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">Tất cả</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="category" 
                  value="book" 
                  v-model="categoryFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">📚 Sách</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="category" 
                  value="food" 
                  v-model="categoryFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">🍕 Đồ ăn</span>
              </label>
            </div>
          </div>

          <!-- Price Range -->
          <div>
            <h4 class="text-sm font-medium text-gray-600 mb-3">Mức giá</h4>
            <div class="space-y-2">
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="price" 
                  value="" 
                  v-model="priceFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">Tất cả</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="price" 
                  value="0-100000" 
                  v-model="priceFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">Dưới 100k</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="price" 
                  value="100000-300000" 
                  v-model="priceFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">100k - 300k</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="price" 
                  value="300000-" 
                  v-model="priceFilter"
                  class="text-primary-500"
                />
                <span class="text-gray-700">Trên 300k</span>
              </label>
            </div>
          </div>
        </div>
      </aside>

      <!-- Products Grid -->
      <main class="flex-1">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h1 class="text-2xl font-bold text-gray-800">
            {{ pageTitle }}
            <span class="text-gray-400 text-lg font-normal">({{ filteredProducts.length }})</span>
          </h1>
          <select 
            v-model="sortBy"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="newest">Mới nhất</option>
            <option value="price-asc">Giá: Thấp đến cao</option>
            <option value="price-desc">Giá: Cao đến thấp</option>
          </select>
        </div>

        <!-- Search Results -->
        <div v-if="searchQuery" class="mb-6 p-4 bg-blue-50 rounded-lg">
          <p class="text-gray-700">
            Kết quả tìm kiếm cho: <strong>"{{ searchQuery }}"</strong>
            <button @click="clearSearch" class="ml-2 text-primary-600 hover:underline">Xóa</button>
          </p>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="bg-gray-200 rounded-xl h-64 animate-pulse"></div>
        </div>

        <!-- Products -->
        <div v-else-if="filteredProducts.length > 0" class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <ProductCard 
            v-for="product in filteredProducts" 
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Không tìm thấy sản phẩm</h3>
          <p class="text-gray-500">Thử thay đổi bộ lọc hoặc tìm kiếm khác</p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductsStore } from '~/stores/products';

const route = useRoute();
const router = useRouter();
const productsStore = useProductsStore();

const loading = ref(true);
const categoryFilter = ref('');
const priceFilter = ref('');
const sortBy = ref('newest');

// Get initial filters from URL
onMounted(async () => {
  categoryFilter.value = (route.query.category as string) || '';
  await productsStore.fetchProducts();
  loading.value = false;
});

// Watch for URL changes
watch(() => route.query.category, (newCategory) => {
  categoryFilter.value = (newCategory as string) || '';
});

const searchQuery = computed(() => (route.query.q as string) || '');

const pageTitle = computed(() => {
  if (searchQuery.value) return 'Kết quả tìm kiếm';
  if (categoryFilter.value === 'book') return '📚 Sách';
  if (categoryFilter.value === 'food') return '🍕 Đồ ăn';
  return 'Tất cả sản phẩm';
});

const filteredProducts = computed(() => {
  let products = [...productsStore.products];

  // Filter by search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (categoryFilter.value) {
    products = products.filter(p => p.category === categoryFilter.value);
  }

  // Filter by price
  if (priceFilter.value) {
    const [min, max] = priceFilter.value.split('-').map(Number);
    products = products.filter(p => {
      if (max) {
        return p.price >= min && p.price <= max;
      }
      return p.price >= min;
    });
  }

  // Sort
  if (sortBy.value === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (sortBy.value === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  }

  return products;
});

const clearSearch = () => {
  router.push('/products');
};
</script>
