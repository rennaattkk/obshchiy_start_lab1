import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),

    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/HomeView.vue')
        },
        {
            path: '/catalog',
            name: 'catalog',
            component: () => import('../views/CatalogView.vue')
        },
        {
            path: '/project/:id',
            alias: '/item/:id',
            name: 'detail',
            component: () => import('../views/DetailView.vue')
        },
        {
            path: '/collection',
            name: 'collection',
            component: () => import('../views/CollectionView.vue')
        },
        {
            path: '/checkout',
            name: 'checkout',
            component: () => import('../views/CheckoutView.vue')
        },
        {
            path: '/about',
            name: 'about',
            component: () => import('../views/AboutView.vue')
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            component: () => import('../views/NotFoundView.vue')
        }
    ]
});

export default router;