import { createWebHistory, createRouter } from "vue-router";
import item from '@/components/item.vue'
import checkout from '@/components/checkout.vue'


const routes = [
    {
        path: '/',
        component: item
    },
    {
        path: '/checkout',
        component: checkout
    },
    
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;