<template>
    <TransitionGroup tag="div" @enter="enter">   
        <div class="row mb-3 align-items-center" v-for="(item,index) in products" :key="item.id" :data-index="index">
            <div class="col-1 m-auto">
                <button class="btn btn-info" @click="$emit('add-item', item)">
                    <font-awesome-icon :icon="['fas', 'cart-shopping']"/>
                </button>
            </div>
            <div class="col-sm-4">
                <img :src="item.image" :alt="item.name" class="img-fluid d-block">
            </div>
            <div class="col">
                <h2 class="text-info">{{ item.name }}</h2>
                <p class="mb-0">{{ item.description }}</p>
                <price :value="Number(item.price)"></price>
            </div>
        </div>
    </TransitionGroup>
</template>

<script>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import price from './price.vue'

    export default {
        name: 'product-list',
        components: {
            FontAwesomeIcon,
            price
        },
        props: ['products'],
        methods: {
            enter: function(el) {
                var delay = el.dataset.index * 100;
                setTimeout(function () {
                    el.className = 'row d-flex mb-3 align-items-center animate__animated animate__fadeInRight'
                }, delay)
            },
        },
    }
</script>