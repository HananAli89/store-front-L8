<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal" role="dialog" aria-modal="true" :aria-labelledby="`modal-title-${product.id}`">
      <button ref="closeButton" class="modal-close" @click="close" aria-label="Close">&times;</button>

      <div class="modal-image">
        <img :src="product.image" :alt="product.name">
      </div>

      <div class="modal-body">
        <p class="product-category">{{ category }}</p>
        <h2 :id="`modal-title-${product.id}`">{{ product.name }}</h2>
        <p class="modal-description">{{ product.description }}</p>

        <div class="modal-footer">
          <p class="product-price">${{ product.price.toFixed(2) }} <small>CAD</small></p>
          <div class="product-controls">
            <input type="number" v-model.number="quantity" min="1" class="quantity-input" aria-label="Quantity" />
            <button @click="addToCart">Add to Cart</button>
          </div>
        </div>

        <p v-if="added" class="modal-added" role="status">Added to your cart ✓</p>
        <router-link class="modal-link" :to="`/product/${product.id}`">View full details →</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { categoryOf } from '../categories'

export default {
  name: 'ProductModal',
  props: ['product'],
  emits: ['addToCart', 'close'],
  data() {
    return {
      quantity: 1,
      added: false
    }
  },
  computed: {
    category() {
      return categoryOf(this.product.id)
    }
  },
  mounted() {
    // Close with the Escape key, stop the page scrolling behind the modal,
    // and move keyboard focus into the modal
    document.addEventListener('keydown', this.onKeydown)
    document.body.style.overflow = 'hidden'
    this.$refs.closeButton.focus()
  },
  unmounted() {
    document.removeEventListener('keydown', this.onKeydown)
    document.body.style.overflow = ''
  },
  methods: {
    onKeydown(event) {
      if (event.key === 'Escape') this.close()
    },
    close() {
      this.$emit('close')
    },
    addToCart() {
      this.$emit('addToCart', {
        productId: this.product.id,
        quantity: this.quantity
      })
      // Show a short confirmation, then close the modal
      this.added = true
      setTimeout(this.close, 900)
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(10, 20, 45, 0.55);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 100;
  animation: fade 0.2s ease;
}

.modal {
  position: relative;
  width: min(880px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: #fff;
  border-radius: 18px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  text-align: left;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
  animation: pop 0.25s ease;
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  padding: 0;
  border-radius: 50%;
  background: #fff;
  color: #1D252C;
  font-size: 1.6rem;
  line-height: 1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1;
}

.modal-close:hover { background: #F0F2F5; }

.modal-image {
  background: linear-gradient(160deg, #EEF3FB, #DCE5F3);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  border-radius: 18px 0 0 18px;
}

.modal-image img { width: 100%; max-width: 340px; }

.modal-body {
  padding: 2.5rem 2rem 2rem;
  display: flex;
  flex-direction: column;
}

.modal-body h2 {
  font-size: 1.6rem;
  color: #1D252C;
  margin: 0.25rem 0 0.75rem;
}

.modal-description { color: #55606B; line-height: 1.55; margin: 0 0 1.5rem; }

.modal-footer {
  margin-top: auto;
  border-top: 1px solid #E6E9EE;
  padding-top: 1.25rem;
}

.modal-footer .product-price { font-size: 1.6rem; margin: 0 0 0.75rem; }
.modal-footer .product-price small { font-size: 0.8rem; color: #7A8590; font-weight: 600; }

.modal-added { color: #1A8F55; font-weight: 600; margin: 0.75rem 0 0; }

.modal-link {
  margin-top: 1rem;
  color: #0046BE;
  font-weight: 600;
  font-size: 0.9rem;
}

@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pop { from { opacity: 0; transform: translateY(12px) scale(0.98); } to { opacity: 1; transform: none; } }

@media (max-width: 768px) {
  .modal { grid-template-columns: 1fr; }
  .modal-image { border-radius: 18px 18px 0 0; }
}
</style>
