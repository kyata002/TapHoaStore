import { defineStore } from 'pinia';
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    type User
} from 'firebase/auth';

interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
}

export const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        user: null,
        loading: true,
        error: null
    }),

    getters: {
        isAuthenticated: (state) => !!state.user,
        userEmail: (state) => state.user?.email || ''
    },

    actions: {
        async login(email: string, password: string) {
            this.loading = true;
            this.error = null;

            try {
                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    throw new Error('Firebase chưa được khởi tạo');
                }
                const result = await signInWithEmailAndPassword(nuxtApp.$firebase.auth, email, password);
                this.user = result.user;
                return true;
            } catch (err: any) {
                this.error = err.message || 'Đăng nhập thất bại';
                return false;
            } finally {
                this.loading = false;
            }
        },

        async logout() {
            try {
                const nuxtApp = useNuxtApp();
                if (nuxtApp.$firebase) {
                    await signOut(nuxtApp.$firebase.auth);
                }
                this.user = null;
            } catch (err) {
                console.error('Logout error:', err);
            }
        },

        initAuth() {
            return new Promise<void>((resolve) => {
                // Wait for client-side hydration
                if (import.meta.server) {
                    this.loading = false;
                    resolve();
                    return;
                }

                const nuxtApp = useNuxtApp();
                if (!nuxtApp.$firebase) {
                    this.loading = false;
                    resolve();
                    return;
                }

                onAuthStateChanged(nuxtApp.$firebase.auth, (user) => {
                    this.user = user;
                    this.loading = false;
                    resolve();
                });
            });
        }
    }
});
