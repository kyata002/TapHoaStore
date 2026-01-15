export default defineNuxtRouteMiddleware(async (to) => {
    // Skip for login page
    if (to.path === '/login') {
        return;
    }

    const authStore = useAuthStore();

    // Wait for auth to initialize if loading
    if (authStore.loading) {
        await authStore.initAuth();
    }

    // Redirect to login if not authenticated
    if (!authStore.isAuthenticated) {
        return navigateTo('/login');
    }
});

// Import auth store
import { useAuthStore } from '~/stores/auth';
