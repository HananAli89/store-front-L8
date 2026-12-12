<template>
  <div class="product-card">
    <button class="product-image" @click="openProduct" :aria-label="`Quick view: ${product.name}`">
      <img :src="product.image" alt="">
      <span class="quick-view">Quick view</span>
    </button>
    <div class="product-body">
      <p class="product-category">{{ category }}</p>
      <h2 class="product-name" @click="openProduct">{{ product.name }}</h2>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-details">
        <p class="product-price">${{ product.price.toFixed(2) }}</p>
        <div class="product-controls">
          <input type="number" v-model.number="quantity" min="1" class="quantity-input" aria-label="Quantity" />
          <button @click="addToCart">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { categoryOf } from '../categories'

export default {
  name: 'ProductCard',
  props: ['product'],
  emits: ['addToCart', 'openProduct'],
  data() {
    return {
      quantity: 1
    }
  },
  computed: {
    category() {
      return categoryOf(this.product.id)
    }
  },
  methods: {
    openProduct() {
      // Ask the product list to open the quick-view modal for this product
      this.$emit('openProduct', this.product)
    },
    addToCart() {
      // Add the product and quantity to the cart
      this.$emit('addToCart', {
        productId: this.product.id,
        quantity: this.quantity
      })
    }
  }
}
</script>
