import { createApp } from 'vue'
import App from './App.vue'
import 'animate.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faCartShopping, faTrash } from '@fortawesome/free-solid-svg-icons'
import { faShopify } from '@fortawesome/free-brands-svg-icons'
import router from '@/router/index.js'


library.add(faCartShopping, faTrash)
library.add(faShopify)


createApp(App).use(router).mount('#app')