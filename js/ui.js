/**
 * LUXE STORE — UI Module
 */

const UI = (() => {
  let toastContainer = null;

  function init() {
    toastContainer = document.querySelector('.toast-container');
    initTheme();
    initScrollReveal();
    initNavbar();
    initBackToTop();
    initRipple();
    initLoadingScreen();
  }

  function initLoadingScreen() {
    const loader = document.querySelector('.loading-screen');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 1200);
    });
  }

  function initTheme() {
    const saved = localStorage.getItem('luxe_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('luxe_theme', next);
    showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled', 'info');
  }

  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  function observeReveals(container) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    container.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar__link, .mobile-menu__link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 100) {
          current = section.getAttribute('id');
        }
      });
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }, { passive: true });
  }

  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initRipple() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn, .product-card__add-cart, .auth-form__submit, .newsletter__btn');
      if (!btn) return;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  function showToast(message, type = 'success') {
    if (!toastContainer) return;

    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <span class="toast__icon">${icons[type] || icons.info}</span>
      <span class="toast__message">${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.overlay');
    if (!hamburger || !mobileMenu) return;

    function toggle() {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      overlay?.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggle);
    overlay?.addEventListener('click', toggle);
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
      link.addEventListener('click', toggle);
    });
  }

  function initCartSidebar() {
    const sidebar = document.querySelector('.cart-sidebar');
    const overlay = document.querySelector('.overlay');
    const openBtns = document.querySelectorAll('[data-cart-open]');
    const closeBtn = document.querySelector('.cart-sidebar__close');
    if (!sidebar) return;

    function open() {
      sidebar.classList.add('active');
      overlay?.classList.add('active');
      document.body.style.overflow = 'hidden';
      renderCartItems();
    }

    function close() {
      sidebar.classList.remove('active');
      if (!document.querySelector('.mobile-menu.active')) {
        overlay?.classList.remove('active');
        document.body.style.overflow = '';
      }
    }

    openBtns.forEach(btn => btn.addEventListener('click', open));
    closeBtn?.addEventListener('click', close);
    overlay?.addEventListener('click', close);
  }

  function renderCartItems() {
    const container = document.querySelector('.cart-sidebar__items');
    const totalEl = document.querySelector('.cart-sidebar__total-value');
    if (!container) return;

    const items = Cart.getItems();

    if (items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty__icon">🛒</div>
          <p>Your cart is empty</p>
          <p style="font-size: var(--text-sm); margin-top: var(--space-sm);">Add some products to get started!</p>
        </div>
      `;
    } else {
      container.innerHTML = items.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <img class="cart-item__image" src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="cart-item__info">
            <div class="cart-item__name">${item.name}</div>
            <div class="cart-item__price">$${(item.price * item.quantity).toFixed(2)}</div>
            <div class="cart-item__controls">
              <div class="product-card__qty" data-id="${item.id}">
                <button class="qty-btn qty-minus" aria-label="Decrease">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn qty-plus" aria-label="Increase">+</button>
              </div>
              <button class="cart-item__remove" data-id="${item.id}">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    if (totalEl) totalEl.textContent = `$${Cart.getTotal().toFixed(2)}`;
  }

  function updateCartCounter() {
    document.querySelectorAll('.cart-count').forEach(counter => {
      const count = Cart.getCount();
      counter.textContent = count;
      counter.style.display = count > 0 ? 'flex' : 'none';
      counter.classList.add('bounce');
      setTimeout(() => counter.classList.remove('bounce'), 400);
    });
  }

  function openQuickView(productId) {
    const product = Products.findById(productId);
    if (!product) return;

    const modal = document.querySelector('.quick-view-modal');
    if (!modal) return;

    const discount = Products.getDiscount(product.price, product.originalPrice);

    modal.querySelector('.modal__image').src = product.image;
    modal.querySelector('.modal__image').alt = product.name;
    modal.querySelector('.modal__info h2').textContent = product.name;
    modal.querySelector('.modal__category').textContent = product.category;
    modal.querySelector('.modal__stars').innerHTML = Products.renderStars(product.rating);
    modal.querySelector('.modal__price-current').textContent = `$${product.price.toFixed(2)}`;

    const originalEl = modal.querySelector('.modal__price-original');
    if (product.originalPrice) {
      originalEl.textContent = `$${product.originalPrice.toFixed(2)}`;
      originalEl.style.display = '';
    } else {
      originalEl.style.display = 'none';
    }

    const discountEl = modal.querySelector('.modal__price-discount');
    if (discount > 0) {
      discountEl.textContent = `-${discount}%`;
      discountEl.style.display = '';
    } else {
      discountEl.style.display = 'none';
    }

    modal.querySelector('.modal__add-cart').dataset.id = product.id;
    modal.classList.add('active');
    document.querySelector('.overlay')?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    document.querySelector('.quick-view-modal')?.classList.remove('active');
    if (!document.querySelector('.cart-sidebar.active')) {
      document.querySelector('.overlay')?.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function initSearch() {
    const input = document.querySelector('.search-input');
    const suggestions = document.querySelector('.search-suggestions');
    if (!input || !suggestions) return;

    input.addEventListener('focus', () => {
      renderSuggestions(input.value);
      suggestions.classList.add('active');
    });

    input.addEventListener('input', () => renderSuggestions(input.value));

    input.addEventListener('blur', () => {
      setTimeout(() => suggestions.classList.remove('active'), 200);
    });

    function renderSuggestions(query) {
      const items = query
        ? SEARCH_SUGGESTIONS.filter(s => s.toLowerCase().includes(query.toLowerCase()))
        : SEARCH_SUGGESTIONS.slice(0, 5);

      suggestions.innerHTML = items.map(s =>
        `<div class="search-suggestion" data-query="${s}">🔍 ${s}</div>`
      ).join('');

      suggestions.querySelectorAll('.search-suggestion').forEach(el => {
        el.addEventListener('mousedown', () => {
          input.value = el.dataset.query;
          suggestions.classList.remove('active');
          document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }

  function initCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    const grid = document.querySelector('#category-products');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filtered = Products.filterByCategory(tab.dataset.category);
        if (grid) {
          grid.style.opacity = '0';
          grid.style.transform = 'translateY(10px)';
          setTimeout(() => {
            Products.render(grid, filtered);
            grid.style.opacity = '1';
            grid.style.transform = 'translateY(0)';
          }, 200);
        }
      });
    });
  }

  function initCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);
    endDate.setHours(23, 59, 59);

    function update() {
      const diff = endDate - new Date();
      if (diff <= 0) return;

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff / 3600000) % 24);
      const minutes = Math.floor((diff / 60000) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const set = (key, val) => {
        const el = document.querySelector(`[data-countdown="${key}"]`);
        if (el) el.textContent = String(val).padStart(2, '0');
      };

      set('days', days);
      set('hours', hours);
      set('minutes', minutes);
      set('seconds', seconds);
    }

    update();
    setInterval(update, 1000);
  }

  function initCarousel() {
    const track = document.querySelector('.testimonials-track');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.querySelector('.carousel-nav--prev');
    const nextBtn = document.querySelector('.carousel-nav--next');
    if (!track) return;

    let current = 0;
    const cards = track.querySelectorAll('.testimonial-card');
    const total = cards.length;
    let visible = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
    let maxSlide = Math.max(0, total - visible);
    let autoplay;

    function goTo(index) {
      current = Math.max(0, Math.min(index, maxSlide));
      const cardWidth = cards[0]?.offsetWidth || 0;
      track.style.transform = `translateX(-${current * (cardWidth + 24)}px)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    }

    function next() { goTo(current + 1 > maxSlide ? 0 : current + 1); }
    function prev() { goTo(current - 1 < 0 ? maxSlide : current - 1); }

    prevBtn?.addEventListener('click', prev);
    nextBtn?.addEventListener('click', next);
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    function startAutoplay() { autoplay = setInterval(next, 5000); }
    function stopAutoplay() { clearInterval(autoplay); }

    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    window.addEventListener('resize', () => {
      visible = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
      maxSlide = Math.max(0, total - visible);
      goTo(current);
    });

    startAutoplay();
  }

  function initNewsletter() {
    const form = document.querySelector('.newsletter__form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter__input');
      const email = input.value.trim();

      if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address', 'error');
        return;
      }

      input.value = '';
      showToast('Thank you for subscribing!', 'success');
    });
  }

  return {
    init,
    initMobileMenu,
    initCartSidebar,
    initSearch,
    initCategoryTabs,
    initCountdown,
    initCarousel,
    initNewsletter,
    observeReveals,
    showToast,
    renderCartItems,
    updateCartCounter,
    openQuickView,
    closeQuickView,
    toggleTheme
  };
})();
