/**
 * LUXE STORE — Main Application Entry Point
 */

document.addEventListener('DOMContentLoaded', () => {
  // Core UI initialization
  UI.init();
  UI.initMobileMenu();
  UI.initCartSidebar();
  UI.initSearch();
  UI.initCategoryTabs();
  UI.initCountdown();
  UI.initNewsletter();

  // Render product grids
  const shopGrid = document.querySelector('#shop-products');
  const featuredGrid = document.querySelector('#featured-products');
  const categoryGrid = document.querySelector('#category-products');

  if (shopGrid) {
    Products.renderWithLoading(shopGrid, PRODUCTS);
  }

  if (featuredGrid) {
    Products.renderWithLoading(featuredGrid, Products.getFeatured(), true, 1000);
  }

  if (categoryGrid) {
    Products.render(categoryGrid, PRODUCTS);
  }

  // Cart subscription
  Cart.subscribe(() => {
    UI.updateCartCounter();
    UI.renderCartItems();
  });
  UI.updateCartCounter();

  // Global event delegation for product interactions
  document.addEventListener('click', handleProductClick);

  // Quick view modal close
  document.querySelector('.modal__close')?.addEventListener('click', UI.closeQuickView);
  document.querySelector('.quick-view-modal')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('quick-view-modal')) UI.closeQuickView();
  });

  // Modal add to cart
  document.querySelector('.modal__add-cart')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    const product = Products.findById(id);
    if (product) {
      Cart.addItem(product);
      UI.showToast(`${product.name} added to cart!`, 'success');
      UI.closeQuickView();
    }
  });

  // Checkout button
  document.querySelector('.cart-sidebar__checkout')?.addEventListener('click', () => {
    if (Cart.getCount() === 0) {
      UI.showToast('Your cart is empty', 'error');
      return;
    }
    UI.showToast('Proceeding to checkout...', 'info');
  });
});

/**
 * Handle delegated click events on product cards and cart items
 */
function handleProductClick(e) {
  const target = e.target;

  // Add to cart
  if (target.closest('.product-card__add-cart')) {
    const btn = target.closest('.product-card__add-cart');
    const product = Products.findById(btn.dataset.id);
    if (!product) return;

    const card = btn.closest('.product-card');
    const qtyEl = card?.querySelector('.qty-value');
    const qty = parseInt(qtyEl?.textContent || '1', 10);

    Cart.addItem(product, qty);
    UI.showToast(`${product.name} added to cart!`, 'success');
    return;
  }

  // Quantity controls
  if (target.closest('.qty-minus') || target.closest('.qty-plus')) {
    const qtyContainer = target.closest('.product-card__qty');
    if (!qtyContainer) return;

    const valueEl = qtyContainer.querySelector('.qty-value');
    let qty = parseInt(valueEl.textContent, 10);

    if (target.closest('.qty-minus')) {
      qty = Math.max(1, qty - 1);
    } else {
      qty += 1;
    }

    valueEl.textContent = qty;

    // Update cart if item exists
    const productId = parseInt(qtyContainer.dataset.id, 10);
    if (Cart.hasItem(productId)) {
      Cart.updateQuantity(productId, qty);
    }
    return;
  }

  // Remove from cart
  if (target.closest('.cart-item__remove')) {
    const id = parseInt(target.closest('.cart-item__remove').dataset.id, 10);
    Cart.removeItem(id);
    UI.showToast('Item removed from cart', 'info');
    return;
  }

  // Wishlist toggle
  if (target.closest('.product-card__wishlist')) {
    const btn = target.closest('.product-card__wishlist');
    const id = parseInt(btn.dataset.id, 10);
    const isActive = Products.toggleWishlist(id);
    btn.classList.toggle('active', isActive);
    btn.textContent = isActive ? '♥' : '♡';
    UI.showToast(
      isActive ? 'Added to wishlist' : 'Removed from wishlist',
      isActive ? 'success' : 'info'
    );
    return;
  }

  // Quick view
  if (target.closest('.product-card__quick-view')) {
    const id = target.closest('.product-card__quick-view').dataset.id;
    UI.openQuickView(id);
    return;
  }
}
