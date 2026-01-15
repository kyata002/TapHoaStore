import { defineStore } from 'pinia';
import {
    collection,
    getDocs,
    updateDoc,
    doc,
    query,
    orderBy
} from 'firebase/firestore';
import type { Order } from '@shared/types';

interface OrdersState {
    orders: Order[];
    loading: boolean;
    error: string | null;
}

export const useOrdersStore = defineStore('orders', {
    state: (): OrdersState => ({
        orders: [],
        loading: false,
        error: null
    }),

    getters: {
        pendingOrders: (state) => state.orders.filter(o => o.status === 'pending'),
        totalRevenue: (state) => state.orders
            .filter(o => o.status === 'delivered')
            .reduce((sum, o) => sum + o.total, 0)
    },

    actions: {
        async fetchOrders() {
            if (import.meta.server) return;

            this.loading = true;
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    console.warn('Firebase chưa được khởi tạo');
                    return;
                }
                const q = query(collection(nuxtApp.$firebase.db, 'orders'), orderBy('createdAt', 'desc'));
                const snapshot = await getDocs(q);

                this.orders = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    createdAt: doc.data().createdAt?.toDate() || new Date()
                })) as Order[];
            } catch (err: any) {
                this.error = err.message;
                console.error('Fetch orders error:', err);
            } finally {
                this.loading = false;
            }
        },

        async updateOrderStatus(id: string, status: Order['status']) {
            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    throw new Error('Firebase chưa được khởi tạo');
                }
                await updateDoc(doc(nuxtApp.$firebase.db, 'orders', id), { status });

                const index = this.orders.findIndex(o => o.id === id);
                if (index !== -1) {
                    this.orders[index].status = status;
                }
            } catch (err: any) {
                this.error = err.message;
                throw err;
            }
        }
    }
});
