<template>
    <div>
        <Navbar :cartShopping="cartShopping" :cartQty="cartQty" :cartTotal="cartTotal" @delete-item="deleteItem" ></Navbar> <br><br>
        <Product :products="products" @add-item="addItem"></product>
    </div>
</template>

<script>
import Navbar from './navbar.vue'
import Product from './product.vue'

export default {
    name: 'temp-item',
    props: [
        'products', 'cartShopping', 'cartQty', 'cartTotal'
    ],
    components: {
        Navbar,
        Product
    },
    methods: {
        addItem: function (item) {
            this.$emit('add', item)
        },
        deleteItem: function (index) {
            this.$emit('delete', index)
        },
    },
}
</script>
