import { defineStore } from 'pinia';
import {
    collection,
    getDocs,
    query,
    where,
    orderBy
} from 'firebase/firestore';
import type { Product } from '@shared/types';

interface ProductsState {
    products: Product[];
    loading: boolean;
    error: string | null;
}

export const useProductsStore = defineStore('products', {
    state: (): ProductsState => ({
        products: [],
        loading: false,
        error: null
    }),

    getters: {
        books: (state) => state.products.filter(p => p.category === 'book' && p.active),
        foods: (state) => state.products.filter(p => p.category === 'food' && p.active),
        getById: (state) => (id: string) => state.products.find(p => p.id === id)
    },

    actions: {
        async fetchProducts() {
            if (import.meta.server) return;
            if (this.products.length > 0) return; // Cache

            this.loading = true;
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    console.warn('Firebase chưa được khởi tạo');
                    return;
                }
                const q = query(
                    collection(nuxtApp.$firebase.db, 'products'),
                    where('active', '==', true),
                    orderBy('createdAt', 'desc')
                );
                const snapshot = await getDocs(q);

                this.products = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    createdAt: doc.data().createdAt?.toDate() || new Date()
                })) as Product[];
            } catch (err: any) {
                this.error = err.message;
                console.error('Fetch products error:', err);
            } finally {
                this.loading = false;
            }
        },

        async searchProducts(searchQuery: string) {
            await this.fetchProducts();
            const q = searchQuery.toLowerCase();
            return this.products.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
            );
        }
    }
});
