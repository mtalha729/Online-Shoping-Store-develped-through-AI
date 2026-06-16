/**
 * LUXE STORE — Products Module
 */

const Products = (() => {
  let currentCategory = 'all';
  let wishlist = new Set();

  function loadWishlist() {
    try {
      const saved = localStorage.getItem('luxe_wishlist');
      if (saved) wishlist = new Set(JSON.parse(saved));
    } catch {
      wishlist = new Set();
    }
  }

  function saveWishlist() {
    localStorage.setItem('luxe_wishlist', JSON.stringify([...wishlist]));
  }

  function renderStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        html += '<span>★</span>';
      } else if (i - 0.5 <= rating) {
        html += '<span>★</span>';
      } else {
        html += '<span class="star-empty">★</span>';
      }
    }
    return html;
  }

  function getBadgeClass(badge) {
    if (!badge) return '';
    const map = {
      'Sale': 'badge--sale',
      'New': 'badge--new',
      'Hot': 'badge--hot',
      'Best Seller': 'badge--bestseller'
    };
    return map[badge] || 'badge--new';
  }

  function getDiscount(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  function renderCard(product, index = 0) {
    const discount = getDiscount(product.price, product.originalPrice);
    const isWishlisted = wishlist.has(product.id);
    const qty = Cart.getQuantity(product.id);

    return `
      <article class="product-card reveal" data-id="${product.id}" data-category="${product.category}" style="transition-delay: ${(index % 6) * 0.1}s">
        <div class="product-card__image-wrapper">
          ${product.badge ? `<span class="product-card__badge badge ${getBadgeClass(product.badge)}">${product.badge}</span>` : ''}
          <div class="product-card__actions-top">
            <button class="product-card__wishlist ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="Add to wishlist" title="Wishlist">
              ${isWishlisted ? '♥' : '♡'}
            </button>
            <button class="product-card__quick-view" data-id="${product.id}" aria-label="Quick view" title="Quick View">
              👁
            </button>
          </div>
          <img class="product-card__image" src="${product.image}" alt="${product.name}" loading="lazy" width="400" height="400">
          <div class="product-card__overlay">
            <button class="btn btn-secondary btn-sm product-card__quick-view" data-id="${product.id}">Quick View</button>
          </div>
        </div>
        <div class="product-card__body">
          <span class="product-card__category">${product.category}</span>
          <h3 class="product-card__name">${product.name}</h3>
          <div class="product-card__rating">
            <span class="stars">${renderStars(product.rating)}</span>
            <span>(${product.reviews})</span>
          </div>
          <div class="price" style="margin-bottom: var(--space-md);">
            <span class="price__current">$${product.price.toFixed(2)}</span>
            ${product.originalPrice ? `<span class="price__original">$${product.originalPrice.toFixed(2)}</span>` : ''}
            ${discount > 0 ? `<span class="price__discount">-${discount}%</span>` : ''}
          </div>
          <div class="product-card__footer">
            <div class="product-card__qty" data-id="${product.id}">
              <button class="qty-btn qty-minus" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${qty || 1}</span>
              <button class="qty-btn qty-plus" aria-label="Increase quantity">+</button>
            </div>
            <button class="product-card__add-cart" data-id="${product.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderSkeletons(count = 6) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `
        <div class="skeleton-card">
          <div class="skeleton skeleton-card__image"></div>
          <div class="skeleton-card__body">
            <div class="skeleton skeleton-card__line skeleton-card__line--short"></div>
            <div class="skeleton skeleton-card__line"></div>
            <div class="skeleton skeleton-card__line skeleton-card__line--short"></div>
          </div>
        </div>
      `;
    }
    return html;
  }

  function filterByCategory(category) {
    currentCategory = category;
    return category === 'all'
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === category);
  }

  function getFeatured() {
    return PRODUCTS.filter(p => p.featured);
  }

  function findById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id));
  }

  function render(container, products, useMasonry = false) {
    if (!container) return;

    container.className = useMasonry
      ? 'products-grid products-grid--masonry'
      : 'products-grid';

    container.innerHTML = products.map((p, i) => renderCard(p, i)).join('');

    if (typeof UI !== 'undefined') {
      UI.observeReveals(container);
    }
  }

  function renderWithLoading(container, products, useMasonry = false, delay = 800) {
    if (!container) return;
    container.innerHTML = renderSkeletons(6);
    setTimeout(() => render(container, products, useMasonry), delay);
  }

  function toggleWishlist(productId) {
    if (wishlist.has(productId)) {
      wishlist.delete(productId);
    } else {
      wishlist.add(productId);
    }
    saveWishlist();
    return wishlist.has(productId);
  }

  function search(query) {
    const q = query.toLowerCase().trim();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  loadWishlist();

  return {
    renderCard,
    renderSkeletons,
    filterByCategory,
    getFeatured,
    findById,
    render,
    renderWithLoading,
    toggleWishlist,
    search,
    renderStars,
    getDiscount,
    get currentCategory() { return currentCategory; }
  };
})();
