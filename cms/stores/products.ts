import { defineStore } from 'pinia';
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    orderBy,
    Timestamp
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
        books: (state) => state.products.filter(p => p.category === 'book'),
        foods: (state) => state.products.filter(p => p.category === 'food'),
        activeProducts: (state) => state.products.filter(p => p.active)
    },

    actions: {
        async fetchProducts() {
            if (import.meta.server) return;

            this.loading = true;
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    throw new Error('Firebase chưa được khởi tạo');
                }
                const q = query(collection(nuxtApp.$firebase.db, 'products'), orderBy('createdAt', 'desc'));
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

        async addProduct(product: Omit<Product, 'id' | 'createdAt'>) {
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    throw new Error('Firebase chưa được khởi tạo');
                }
                const docRef = await addDoc(collection(nuxtApp.$firebase.db, 'products'), {
                    ...product,
                    createdAt: Timestamp.now()
                });

                this.products.unshift({
                    ...product,
                    id: docRef.id,
                    createdAt: new Date()
                });

                return docRef.id;
            } catch (err: any) {
                this.error = err.message;
                throw err;
            }
        },

        async updateProduct(id: string, updates: Partial<Product>) {
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    throw new Error('Firebase chưa được khởi tạo');
                }
                await updateDoc(doc(nuxtApp.$firebase.db, 'products', id), updates);

                const index = this.products.findIndex(p => p.id === id);
                if (index !== -1) {
                    this.products[index] = { ...this.products[index], ...updates };
                }
            } catch (err: any) {
                this.error = err.message;
                throw err;
            }
        },

        async deleteProduct(id: string) {
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    throw new Error('Firebase chưa được khởi tạo');
                }
                await deleteDoc(doc(nuxtApp.$firebase.db, 'products', id));
                this.products = this.products.filter(p => p.id !== id);
            } catch (err: any) {
                this.error = err.message;
                throw err;
            }
        }
    }
});
