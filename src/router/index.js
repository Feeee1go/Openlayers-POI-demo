import { createRouter, createWebHistory } from 'vue-router'
import Home from "../views/Home.vue";
import MapPage from "../views/MapPage.vue";
import PoiList from "../views/PoiList.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home
    },

    {
      path: "/map",
      name: "map",
      component: MapPage
    },

    {
      path: "/poi-list",
      name: "poi-list",
      component: PoiList
    }

    
  ],
})

export default router
