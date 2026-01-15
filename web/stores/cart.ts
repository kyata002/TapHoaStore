import { defineStore } from 'pinia';
import type { Product, CartItem } from '@shared/types';

interface CartState {
    items: CartItem[];
}

export const useCartStore = defineStore('cart', {
    state: (): CartState => ({
        items: []
    }),

    getters: {
        totalItems: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
        totalPrice: (state) => state.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
        isEmpty: (state) => state.items.length === 0
    },

    actions: {
        addItem(product: Product, quantity = 1) {
            const existing = this.items.find(item => item.product.id === product.id);

            if (existing) {
                existing.quantity += quantity;
            } else {
                this.items.push({ product, quantity });
            }

            this.saveToStorage();
        },

        removeItem(productId: string) {
            this.items = this.items.filter(item => item.product.id !== productId);
            this.saveToStorage();
        },

        updateQuantity(productId: string, quantity: number) {
            const item = this.items.find(item => item.product.id === productId);
            if (item) {
                if (quantity <= 0) {
                    this.removeItem(productId);
                } else {
                    item.quantity = quantity;
                    this.saveToStorage();
                }
            }
        },

        clearCart() {
            this.items = [];
            this.saveToStorage();
        },

        saveToStorage() {
            if (typeof window !== 'undefined') {
                localStorage.setItem('cart', JSON.stringify(this.items));
            }
        },

        loadFromStorage() {
            if (typeof window !== 'undefined') {
                const saved = localStorage.getItem('cart');
                if (saved) {
                    try {
                        this.items = JSON.parse(saved);
                    } catch {
                        this.items = [];
                    }
                }
            }
        }
    }
});
