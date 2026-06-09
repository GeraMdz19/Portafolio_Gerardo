import Lobbyv2 from "./components/Lobbyv2.vue";
import { createRouter, createWebHistory } from "vue-router"

const routes = [
    {
        name: 'Lobbyv2',
        path: '/',
        component: Lobbyv2
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;