class ClixStickyBuy extends HTMLElement {
  connectedCallback() {
    if (this.observer || this.closest('quick-add-modal')) return;
    const info = this.closest('product-info');
    const submit = info?.querySelector('product-form button[name="add"]');
    if (!submit) return;
    const button = this.querySelector('button');
    const price = info.querySelector('[id^="price-"]');
    const priceLabel = this.querySelector('[data-clix-sticky-price]');
    const sync = () => {
      button.disabled = submit.disabled || submit.getAttribute('aria-disabled') === 'true';
      button.textContent = submit.querySelector('span')?.textContent.trim() || submit.textContent.trim();
      const amount = price?.querySelector('.price--on-sale .price-item--sale')
        || price?.querySelector('.price__regular .price-item--regular');
      priceLabel.textContent = amount?.textContent.trim() || '';
    };
    this.observer = new IntersectionObserver(([entry]) => {
      this.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
    });
    this.observer.observe(submit);
    this.mutations = new MutationObserver(sync);
    this.mutations.observe(submit, { attributes: true, childList: true, subtree: true });
    if (price) this.mutations.observe(price, { childList: true, subtree: true, characterData: true });
    this.onPurchase = () => submit.click();
    button.addEventListener('click', this.onPurchase);
    sync();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.mutations?.disconnect();
    if (this.onPurchase) this.querySelector('button').removeEventListener('click', this.onPurchase);
    this.observer = null;
  }
}

customElements.define('clix-sticky-buy', ClixStickyBuy);

class ClixWishlist {
  constructor(dialog) {
    this.dialog = dialog;
    this.list = dialog.querySelector('[data-clix-wishlist-items]');
    this.empty = dialog.querySelector('[data-clix-wishlist-empty]');
    this.shop = dialog.querySelector('[data-clix-wishlist-shop]');
    this.status = dialog.querySelector('[data-clix-wishlist-status]');
    this.addAllButton = dialog.querySelector('[data-clix-wishlist-all]');
    this.storageKey = 'clixsonveda:wishlist:' + (dialog.dataset.shop || location.host);
    this.entries = this.read();
    this.products = new Map();
    this.busy = false;

    document.addEventListener('click', (event) => this.onClick(event));
    window.addEventListener('storage', (event) => {
      if (event.key !== this.storageKey && event.key !== null) return;
      this.entries = this.read();
      this.syncButtons();
      if (dialog.open && !this.busy) this.render();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left) dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('clix-wishlist-open');
      if (this.restoreFocus) this.trigger?.focus();
      this.restoreFocus = true;
    });
    this.observer = new MutationObserver((records) => {
      for (const { addedNodes } of records) {
        for (const node of addedNodes) {
          if (node instanceof HTMLElement) this.syncButtons(node);
        }
      }
    });
    this.observer.observe(document.body, { childList: true, subtree: true });
    this.syncButtons();
  }

  read() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
      return Array.isArray(saved) ? saved.filter((entry) => entry && entry.id && entry.title && this.productPath(entry.url)) : [];
    } catch {
      return [];
    }
  }

  productPath(url) {
    try {
      const parsed = new URL(url, location.origin);
      return parsed.origin === location.origin && /\/products\/[^/]+$/.test(parsed.pathname) ? parsed.pathname : null;
    } catch {
      return null;
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.entries));
    } catch {
      this.status.textContent = 'Wishlist storage is unavailable. Your current list is saved for this visit.';
    }
    this.syncButtons();
  }

  syncButtons(root = document) {
    const selector = '[data-clix-save], [data-clix-wishlist-open]';
    const buttons = [...root.querySelectorAll(selector)];
    if (root.matches?.(selector)) buttons.unshift(root);
    for (const button of buttons) {
      if (button.dataset.clixSave) {
        const saved = this.entries.some((entry) => entry.id === button.dataset.clixSave);
        button.setAttribute('aria-pressed', String(saved));
        button.setAttribute('aria-label', (saved ? 'Remove ' : 'Save ') + button.dataset.clixTitle + (saved ? ' from wishlist' : ' to wishlist'));
      }
      button.hidden = false;
    }
  }

  onClick(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('[data-clix-wishlist-open]')) {
      this.trigger = button;
      this.status.textContent = '';
      this.products.clear();
      this.render();
      this.dialog.showModal();
      document.documentElement.classList.add('clix-wishlist-open');
      return;
    }
    if (button.matches('[data-clix-wishlist-close]')) {
      this.dialog.close();
      return;
    }
    if (this.busy) return;
    const { clixSave: id, clixUrl: url, clixTitle: title, clixImage: image } = button.dataset;
    if (id && this.productPath(url)) {
      if (this.entries.some((entry) => entry.id === id)) this.remove(id);
      else {
        this.entries.unshift({ id, url: this.productPath(url), title, image });
        this.save();
      }
    }
    if (button.dataset.clixRemove) this.remove(button.dataset.clixRemove);
    if (button.dataset.clixVariant) this.add([button.dataset.clixVariant]);
    if (button.matches('[data-clix-wishlist-all]')) {
      const variants = [...this.list.querySelectorAll('[data-clix-variant]')].map((item) => item.dataset.clixVariant);
      this.add(variants);
    }
  }

  remove(id) {
    const row = [...this.list.children].find((item) => item.dataset.productId === id);
    const next = row?.nextElementSibling || row?.previousElementSibling;
    this.entries = this.entries.filter((entry) => entry.id !== id);
    this.save();
    row?.remove();
    this.updateState();
    if (row && this.dialog.open) {
      (next?.querySelector('[data-clix-remove]') || this.dialog.querySelector('[data-clix-wishlist-close]')).focus();
    }
  }

  getProduct(entry) {
    if (!this.products.has(entry.id)) {
      this.products.set(entry.id, fetch(this.productPath(entry.url) + '.js', { headers: { Accept: 'application/json' } })
        .then((response) => response.ok ? response.json() : null)
        .catch(() => null));
    }
    return this.products.get(entry.id);
  }

  updateState() {
    const empty = !this.entries.length;
    this.empty.hidden = !empty;
    this.shop.hidden = !empty;
    this.addAllButton.hidden = this.list.querySelectorAll('[data-clix-variant]').length < 2;
  }

  render() {
    this.list.replaceChildren(...this.entries.map((entry) => {
      const row = document.createElement('li');
      row.className = 'clix-wishlist__item';
      row.dataset.productId = entry.id;
      if (entry.image) {
        const image = document.createElement('img');
        image.src = entry.image;
        image.alt = '';
        image.width = 70;
        image.height = 70;
        image.loading = 'lazy';
        row.append(image);
      } else {
        row.append(document.createElement('span'));
      }
      const content = document.createElement('div');
      const link = document.createElement('a');
      link.href = this.productPath(entry.url);
      link.textContent = entry.title;
      const actions = document.createElement('div');
      actions.className = 'clix-wishlist__actions';
      content.append(link, actions);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'clix-wishlist__remove';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + entry.title);
      remove.dataset.clixRemove = entry.id;
      row.append(content, remove);
      this.getProduct(entry).then((item) => {
        if (!row.isConnected || !item || String(item.id) !== entry.id) return;
        const variant = item.variants?.length === 1 ? item.variants[0] : null;
        if (variant?.available && variant.title === 'Default Title' && !item.gift_card
          && !item.requires_selling_plan && !variant.requires_selling_plan && !item.selling_plan_groups?.length
          && (!variant.quantity_rule || (variant.quantity_rule.min === 1 && variant.quantity_rule.increment === 1))) {
          const add = document.createElement('button');
          add.type = 'button';
          add.className = 'button button--secondary';
          add.textContent = 'Add to cart';
          add.dataset.clixVariant = String(variant.id);
          actions.append(add);
        } else {
          const choose = document.createElement(item.available ? 'a' : 'span');
          if (item.available) choose.href = link.href;
          choose.textContent = item.available ? 'Choose options' : 'Sold out';
          actions.append(choose);
        }
        this.updateState();
      });
      return row;
    }));
    this.updateState();
  }

  async add(variants) {
    if (this.busy || !variants.length) return;
    this.busy = true;
    this.dialog.setAttribute('aria-busy', 'true');
    this.status.textContent = 'Adding to cart…';
    const drawer = document.querySelector('cart-drawer');
    const sections = drawer?.getSectionsToRender().map((section) => section.id) || [];
    let added = false;
    try {
      const response = await fetch(routes.cart_add_url + '.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          items: [...new Set(variants)].map((id) => ({ id: Number(id), quantity: 1 })),
          ...(sections.length ? { sections, sections_url: location.pathname } : {}),
        }),
      });
      const result = await response.json();
      if (!response.ok || result.status) {
        this.status.textContent = result.description || 'This selection could not be added. Check product availability.';
        return;
      }
      added = true;
      if (!drawer || !sections.every((id) => result.sections?.[id])) {
        location.assign(routes.cart_url);
        return;
      }
      const cartResponse = await fetch(routes.cart_url + '.js', { headers: { Accept: 'application/json' } });
      if (!cartResponse.ok) {
        location.assign(routes.cart_url);
        return;
      }
      const cartData = await cartResponse.json();
      this.restoreFocus = false;
      this.dialog.close();
      drawer.setActiveElement(this.trigger);
      await publish(PUB_SUB_EVENTS.cartUpdate, { source: 'clix-wishlist', cartData });
      drawer.renderContents({ ...result, id: result.items?.[0]?.id });
    } catch {
      if (added) location.assign(routes.cart_url);
      else this.status.textContent = 'The cart did not confirm the change. Check your cart before trying again.';
    } finally {
      this.busy = false;
      this.dialog.removeAttribute('aria-busy');
    }
  }
}

const clixWishlist = document.querySelector('#ClixWishlist');
if (clixWishlist && typeof clixWishlist.showModal === 'function') new ClixWishlist(clixWishlist);

