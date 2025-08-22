<template>
  <div class="container">
      <router-view
      :cartShopping="cartShopping"
      :cartQty="cartQty"
      :cartTotal="cartTotal"
      :products="products"
      @add="addItem"
      @delete="deleteItem">
      </router-view>
  </div>
</template>

<script>

export default {
  name: 'App',
  data: function () {
    return {
      products: [],
      cartShopping: [],
    }
  },

  mounted: function() {
    fetch('https://hplussport.com/api/products/order/price')
    .then(response => response.json())
    .then(data => {
      this.products = data;
    })
  },

  methods: {
    addItem: function(products) {
      let productIndex;
      let productExist = this.cartShopping.filter(function(item, index) {
        if (item.products.id == Number(products.id)) {
          productIndex = index;
          return true;
        } else {
          return false;
        }
      });
      if (productExist.length) {
        this.cartShopping[productIndex].qty++;
      } else {
        this.cartShopping.push({products: products, qty: 1});
      }
    },
    deleteItem: function(key) {
      if ( this.cartShopping[key].qty > 1) {
        this.cartShopping[key].qty--;
      } else {
        this.cartShopping.splice(key, 1);
      }
    }
  },

  computed: {
    cartTotal: function() {
      let sum = 0;
      for (let key in this.cartShopping) {
        sum = sum + (this.cartShopping[key].products.price * this.cartShopping[key].qty)
      }
      return sum;
    },
    cartQty: function() {
      let qty = 0;
      for (let key in this.cartShopping) {
        qty = qty + this.cartShopping[key].qty;
      }
      return qty
    },
  },
}
</script>

