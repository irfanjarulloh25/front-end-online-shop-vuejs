<template>
    <div class="container m-5">
        <h1>CheckOut</h1>
        <table class="table table-hover" v-if="cartShopping.length > 0">
            <caption class="text-end h3">
                <b>Total:</b>
                <price class="d-block text-succes font-weight-light" :value="Number(cartTotal)"></price>
            </caption>
            <thead>
                <tr>
                    <th scope="col"></th>
                    <th scope="col">item</th>
                    <th scope="col" class="text-center">Qty</th>
                    <th scope="col" class="text-right">Price</th>
                    <th scope="col" class="text-right">Sub-Total</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(item, index) in cartShopping" :key="item.products.id">
                    <td class="text-center">
                        <div class="btn-group">
                            <button @click="$emit('add', item.products)" class="btn btn-info">+</button>
                            <button @click="$emit('delete', index)" class="btn btn-outline-info">-</button>
                        </div>
                    </td>
                    <th scope="row">{{ item.products.name }}</th>
                    <th scope="row" class="text-center">{{ item.qty }}</th>
                    <th scope="row" class="text-right"><price :value="Number(item.products.price)"></price></th>
                    <th scope="row" class="text-right"><price class="d-block text-succes font-weight-light" :value="Number(item.products.price * item.qty)"></price></th>
                </tr>
            </tbody>
        </table>
        <div class="row">
        <button type="submit" class="btn btn-outline-primary">submit</button>
        <router-link class="btn btn-sm btn-outline-info text-dark" to="/">Back to MyShop</router-link>
        </div>
    </div>
</template>

<script>
import price from './price.vue'

export default {
    name: "checkout-list",
    props: ['cartShopping', "cartTotal"],
    components: {
        price
    },
}
</script>
