<template>
    <nav class="navbar navbar-expand-lg bg-info fixed-top ">
        <div class="container-fluid">
            <a class="navbar-brand" href="#"><font-awesome-icon icon="fa-brands fa-shopify" />Online Shop</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse text-align-end" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="#">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="#">Login</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="#">Sign Up</a>
                    </li>
                    <div class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><font-awesome-icon icon="fa-solid fa-cart-shopping" /></a>
                        <div class="dropdown-menu text-end">
                            <div class="dropdown-item" href="#" v-for="(item, index) in cartShopping" :key="index">
                                <span class="m-1">{{ item.qty }}</span>
                                {{ item.products.name}}
                                <price :value="Number(item.products.price * item.qty)"></price>
                                <button class="btn btn-danger m-2" @click.stop="$emit('delete-item', index)"><font-awesome-icon icon="fa-solid fa-trash" /></button>
                            </div>
                            <div class="row m-2">
                                <router-link class="btn btn-sm btn-info btn-outline-primary text-dark float-right mr-2" to="/checkout" v-if="cartShopping.length > 0">Checkout</router-link>
                            </div>
                        </div>
                    </div>
                </ul>
                <form class="d-flex m-2" role="search">
                    <input class="form-control me-2 bg-info" type="search" placeholder="Search" aria-label="Search">
                    <button class="btn btn-info btn-outline-primary" type="submit">Search</button>
                </form>
            </div>
        </div>
    </nav>
</template>

<script>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import price from './price.vue'
    export default {
        name: 'NavBar',
        components: {
            FontAwesomeIcon,
            price,
        },
        props: ['products', 'cartShopping', 'cartQty', 'cartTotal']
    }

</script>
