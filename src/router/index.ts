import { createRouter, createWebHistory } from "vue-router";


const routes = [
    {
        path: "/",
        name: "Home",
        component: () => import("../home/Home.vue"),
    },
    {
        path: "/movies",
        name: "Movies",
        component: () => import("../features/films/FilmsView.vue"),
    },
    {
        path: "/movies/:id",
        name: "MovieDetail",
        component: () => import("../features/films/FilmDetail.vue"),
    },
    {
        path: "/customers",
        name: "Customers",
        component: () => import("../features/customers/CustomersView.vue"),
    },
    {
        path: "/customers/:id",
        name: "Customer",
        component: () => import("../features/customers/CustomerDetail.vue"),
    },
    {
        path: "/actors",
        name: "Actors",
        component: () => import("../features/actors/ActorsView.vue"),
    },
    {
        path: "/actors/:id",
        name: "ActorDetail",
        component: () => import("../features/actors/ActorDetail.vue"),
    }

];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;