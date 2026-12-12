<template>
  <section class="hero">
    <div class="hero-text">
      <p class="hero-eyebrow">Best Buy Cloud Store</p>
      <h1>Tech that fits<br>your <span>everyday.</span></h1>
      <p class="hero-sub">Laptops, TVs, audio, phones and gaming, picked for the way you work, watch and play.</p>
      <a href="#products" class="hero-button">Shop the collection</a>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="hero-circle"></div>
      <img class="hero-main" src="/oled.svg" alt="">
      <img class="hero-side" src="/headphones.svg" alt="">
      <div class="hero-badge">New<br><strong>arrivals</strong></div>
    </div>
  </section>

  <section class="perks">
    <div class="perk"><span class="perk-icon">⚡</span>Fast, secure checkout</div>
    <div class="perk"><span class="perk-icon">📦</span>Orders packed by our team</div>
    <div class="perk"><span class="perk-icon">☁️</span>Powered by Azure</div>
  </section>

  <section id="products" class="products-section">
    <div class="section-head">
      <p class="section-eyebrow">Shop the collection</p>
      <h2>Popular right now</h2>
      <p class="section-sub">Click any product for a quick look.</p>
    </div>
    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @addToCart="addToCart"
        @openProduct="selectedProduct = $event"
      />
    </div>
  </section>

  <ProductModal
    v-if="selectedProduct"
    :product="selectedProduct"
    @addToCart="addToCart"
    @close="selectedProduct = null"
  />
</template>

<script>
  import ProductCard from '../components/ProductCard'
  import ProductModal from '../components/ProductModal'

  export default {
    name: 'ProductList',
    props: ['products'],
    emits: ['addToCart'],
    components: {
      ProductCard,
      ProductModal
    },
    data() {
      return {
        // The product shown in the quick-view modal (null = modal closed)
        selectedProduct: null
      }
    },
    methods: {
      addToCart({ productId, quantity }) {
        this.$emit('addToCart', {
          productId: productId,
          quantity: quantity
        })
      }
    }
  }
</script>

<style scoped>
.hero {
  box-sizing: border-box;
  max-width: 1200px;
  margin: 0 auto;
  border-radius: 22px;
  background: linear-gradient(120deg, #001E73 0%, #0046BE 65%, #2A6BE0 100%);
  color: #fff;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: center;
  gap: 2rem;
  padding: 3.5rem 3.5rem;
  text-align: left;
  overflow: hidden;
  position: relative;
}

.hero-eyebrow {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #FFE000;
  margin: 0;
}

.hero h1 {
  font-size: 3.2rem;
  line-height: 1.08;
  margin: 0.75rem 0 1rem;
  letter-spacing: -1px;
}

.hero h1 span { color: #FFE000; }

.hero-sub { font-size: 1.05rem; line-height: 1.55; color: #D6E2FF; max-width: 440px; margin: 0 0 1.75rem; }

.hero-button {
  display: inline-block;
  background: #FFE000;
  color: #1D252C;
  font-weight: 700;
  padding: 0.9rem 1.6rem;
  border-radius: 10px;
  transition: transform 0.15s ease;
}

.hero-button:hover { transform: translateY(-2px); }

.hero-art { position: relative; height: 320px; }

.hero-circle {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
}

.hero-main {
  position: absolute;
  width: 300px;
  top: 0;
  left: 50%;
  transform: translateX(-55%);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.3);
}

.hero-side {
  position: absolute;
  width: 150px;
  bottom: 0;
  right: 4%;
  border-radius: 14px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3);
}

.hero-badge {
  position: absolute;
  top: 18px;
  left: 2%;
  background: #FFE000;
  color: #1D252C;
  border-radius: 12px;
  padding: 0.6rem 0.9rem;
  font-size: 0.85rem;
  line-height: 1.2;
  transform: rotate(-6deg);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.2);
}

.perks {
  max-width: 1200px;
  margin: 1.25rem auto 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.perk {
  background: #fff;
  border-radius: 12px;
  padding: 1rem;
  font-weight: 600;
  color: #1D252C;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.perk-icon { font-size: 1.2rem; }

.products-section {
  max-width: 1200px;
  margin: 2.5rem auto 3rem;
  scroll-margin-top: 90px;
}

.section-head { text-align: left; margin-bottom: 0.5rem; padding: 0 0.25rem; }

.section-eyebrow {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #0046BE;
  margin: 0;
}

.section-head h2 { font-size: 1.9rem; color: #1D252C; margin: 0.3rem 0; }
.section-sub { color: #6B7580; margin: 0; }

@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding: 2.5rem 1.75rem; }
  .hero h1 { font-size: 2.4rem; }
  .hero-art { height: 260px; }
  .perks { grid-template-columns: 1fr; }
}
</style>
