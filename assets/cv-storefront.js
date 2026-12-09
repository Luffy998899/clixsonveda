const cvReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function cvUpdateMotionButton(button, paused) {
  if (!button) return;
  button.textContent = (paused ? 'Resume ' : 'Pause ') + button.dataset.cvLabel;
}

class ClixHeaderGroup extends HTMLElement {
  connectedCallback() {
    const measure = () => document.documentElement.style.setProperty('--cv-header-height', `${this.offsetHeight}px`);
    measure();
    this.observer = new ResizeObserver(measure);
    this.observer.observe(this);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    document.documentElement.style.removeProperty('--cv-header-height');
  }
}

class ClixCampaign extends HTMLElement {
  connectedCallback() {
    if (this.events) return;
    this.stage = this.querySelector('[data-cv-stage]');
    this.slides = [...this.stage.children];
    this.controls = this.querySelector('[data-cv-controls]');
    if (!this.controls) return;

    this.events = new AbortController();
    const { signal } = this.events;
    this.motion = this.querySelector('[data-cv-motion]');
    this.status = this.querySelector('[data-cv-slide-status]');
    this.dots = [...this.querySelectorAll('[data-cv-slide]')];
    this.interval = Number(this.style.getPropertyValue('--cv-slide-ms')) || 5000;
    this.index = 0;
    this.paused = false;
    this.selectedInEditor = false;

    this.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button || !this.controls.contains(button)) return;
      if (button === this.motion) {
        this.paused = !this.paused;
        cvUpdateMotionButton(this.motion, this.paused);
        this.schedule();
      } else if (button.hasAttribute('data-cv-slide')) {
        this.show(Number(button.dataset.cvSlide), true);
      } else {
        this.show(this.index + (button.hasAttribute('data-cv-prev') ? -1 : 1), true);
      }
    }, { signal });

    this.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      this.show(this.index + (event.key === 'ArrowLeft' ? -1 : 1), true);
    }, { signal });

    let touchStart;
    this.stage.addEventListener('touchstart', (event) => {
      touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
    }, { signal, passive: true });
    this.stage.addEventListener('touchend', (event) => {
      if (!touchStart || !event.changedTouches.length) return;
      const touch = event.changedTouches[0];
      const x = touch.clientX - touchStart.clientX;
      const y = touch.clientY - touchStart.clientY;
      touchStart = undefined;
      if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) {
        this.show(this.index + (x < 0 ? 1 : -1), true);
      }
    }, { signal, passive: true });

    this.addEventListener('shopify:block:select', (event) => {
      const index = this.slides.findIndex((slide) => slide === event.target || slide.contains(event.target));
      if (index < 0) return;
      this.selectedInEditor = true;
      this.show(index, false);
    }, { signal });
    this.addEventListener('shopify:block:deselect', () => {
      this.selectedInEditor = false;
      this.schedule();
    }, { signal });
    for (const type of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
      this.addEventListener(type, () => queueMicrotask(() => this.schedule()), { signal });
    }
    document.addEventListener('visibilitychange', () => this.schedule(), { signal });
    cvReducedMotion.addEventListener('change', () => this.schedule(), { signal });

    this.show(0, false);
    this.controls.hidden = false;
    this.slides.forEach((slide) => { slide.hidden = false; });
    this.schedule();
  }

  show(next, announce) {
    this.index = (next + this.slides.length) % this.slides.length;
    this.slides.forEach((slide, index) => {
      const active = index === this.index;
      slide.classList.toggle('is-active', active);
      slide.inert = !active;
      slide.setAttribute('aria-hidden', String(!active));
    });
    this.dots.forEach((dot, index) => dot.setAttribute('aria-current', String(index === this.index)));
    if (announce) {
      this.status.textContent = 'Campaign ' + (this.index + 1) + ' of ' + this.slides.length;
      this.paused = true;
      cvUpdateMotionButton(this.motion, true);
    }
    this.schedule();
  }

  schedule() {
    clearTimeout(this.timer);
    if (!this.events || !this.motion || this.paused || this.selectedInEditor || document.hidden || cvReducedMotion.matches) return;
    if (this.matches(':focus-within') || (window.matchMedia('(hover: hover)').matches && this.matches(':hover'))) return;
    this.timer = setTimeout(() => this.show(this.index + 1, false), this.interval);
  }

  disconnectedCallback() {
    clearTimeout(this.timer);
    this.events?.abort();
    this.events = null;
  }
}

class ClixMarquee extends HTMLElement {
  connectedCallback() {
    if (this.events) return;
    this.events = new AbortController();
    const { signal } = this.events;
    this.track = this.querySelector('.cv-marquee__track');
    this.group = this.querySelector('.cv-marquee__group');
    this.clip = this.querySelector('.cv-marquee__clip');
    this.button = this.querySelector('[data-cv-motion]');
    this.button.addEventListener('click', () => {
      this.toggleAttribute('data-paused');
      cvUpdateMotionButton(this.button, this.hasAttribute('data-paused'));
    }, { signal });
    this.observer = new ResizeObserver(() => this.fill());
    this.observer.observe(this.clip);
    document.fonts?.ready.then(() => { if (this.events?.signal === signal) this.fill(); });
    cvReducedMotion.addEventListener('change', () => this.fill(), { signal });
    this.fill();
  }

  fill() {
    this.removeAttribute('data-moving');
    this.querySelectorAll('[data-cv-clone]').forEach((node) => node.remove());
    this.clip.tabIndex = 0;
    if (cvReducedMotion.matches || !this.clip.clientWidth) return;
    const messages = Array.from(this.group.children);
    const width = this.group.getBoundingClientRect().width;
    if (!width) return;
    const repeats = Math.ceil((this.clip.clientWidth + 1) / width);
    for (let index = 1; index < repeats; index += 1) {
      this.group.append(...messages.map((message) => {
        const clone = document.createElement('span');
        clone.className = message.className;
        clone.textContent = message.textContent;
        clone.setAttribute('aria-hidden', 'true');
        clone.setAttribute('data-cv-clone', '');
        return clone;
      }));
    }
    const loop = document.createElement('div');
    loop.className = this.group.className;
    loop.setAttribute('data-cv-clone', '');
    loop.setAttribute('aria-hidden', 'true');
    for (const message of this.group.children) {
      const clone = document.createElement('span');
      clone.className = message.className;
      clone.textContent = message.textContent;
      loop.append(clone);
    }
    this.track.append(loop);
    this.setAttribute('data-moving', '');
    this.clip.removeAttribute('tabindex');
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.events?.abort();
    this.events = null;
  }
}

class ClixCollectionRail extends HTMLElement {
  connectedCallback() {
    if (this.events) return;
    this.track = this.querySelector('[data-cv-track]');
    this.controls = this.querySelector('[data-cv-controls]');
    const [previous, next] = this.controls.querySelectorAll('button');
    this.events = new AbortController();
    const { signal } = this.events;
    const update = () => {
      const overflow = this.track.scrollWidth - this.track.clientWidth;
      const position = Math.abs(this.track.scrollLeft);
      this.controls.hidden = overflow <= 2;
      if (overflow > 2) {
        previous.setAttribute('aria-disabled', String(position <= 2));
        next.setAttribute('aria-disabled', String(position >= overflow - 2));
      }
    };
    const scroll = (direction) => {
      const first = this.track.firstElementChild;
      if (!first) return;
      const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(this.track).columnGap || '0');
      const gap = step - first.getBoundingClientRect().width;
      const visible = Math.max(1, Math.floor((this.track.clientWidth + gap + 2) / step));
      const flow = getComputedStyle(this.track).direction === 'rtl' ? -1 : 1;
      this.track.scrollBy({ left: direction * flow * step * visible, behavior: cvReducedMotion.matches ? 'instant' : 'smooth' });
    };
    previous.addEventListener('click', () => {
      if (previous.getAttribute('aria-disabled') !== 'true') scroll(-1);
    }, { signal });
    next.addEventListener('click', () => {
      if (next.getAttribute('aria-disabled') !== 'true') scroll(1);
    }, { signal });
    this.track.addEventListener('scroll', update, { signal, passive: true });
    this.observer = new ResizeObserver(update);
    this.observer.observe(this.track);
    update();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.events?.abort();
    this.events = null;
  }
}

class ClixDatedOffer extends HTMLElement {
  connectedCallback() {
    const value = this.dataset.end;
    const match = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?(?:Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/.exec(value);
    if (!match) return;
    const [, year, month, day] = match.map(Number);
    const calendar = new Date(Date.UTC(year, month - 1, day));
    if (calendar.getUTCMonth() !== month - 1 || calendar.getUTCDate() !== day) return;
    const end = Date.parse(value);
    if (!Number.isFinite(end) || end <= Date.now()) return;
    const time = this.querySelector('[data-cv-deadline]');
    const clock = this.querySelector('[data-cv-countdown]');
    const editorNote = this.nextElementSibling?.matches('[data-cv-offer-editor]') ? this.nextElementSibling : null;
    time.dateTime = value;
    time.textContent = new Intl.DateTimeFormat(document.documentElement.lang || 'en', {
      dateStyle: 'medium', timeStyle: 'short',
    }).format(end);
    const tick = () => {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      if (seconds <= 0) {
        clearInterval(this.timer);
        this.hidden = true;
        if (editorNote) editorNote.hidden = false;
        return;
      }
      const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
      const [days, hours, minutes, rest] = values.map((part) => String(part).padStart(2, '0'));
      clock.textContent = (Number(days) ? days + 'd  ' : '') + hours + 'h  ' + minutes + 'm  ' + rest + 's';
    };
    tick();
    this.hidden = false;
    if (editorNote) editorNote.hidden = true;
    this.timer = setInterval(tick, 1000);
  }

  disconnectedCallback() {
    clearInterval(this.timer);
  }
}

customElements.define('cv-header-group', ClixHeaderGroup);
customElements.define('cv-hero', ClixCampaign);
customElements.define('cv-marquee', ClixMarquee);
customElements.define('cv-rail', ClixCollectionRail);
customElements.define('cv-offer', ClixDatedOffer);
