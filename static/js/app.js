(() => {
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }

  function initThemePreference() {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      applyTheme(storedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    }

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isDark = root.classList.contains('dark');
        const nextTheme = isDark ? 'light' : 'dark';
        localStorage.setItem('theme', nextTheme);
        applyTheme(nextTheme);
      });
    });

    window.addEventListener('load', () => {
      document.body.classList.remove('no-transitions');
    });
  }

  function initMobileNav() {
    document.querySelectorAll('[data-mobile-toggle]').forEach((btn) => {
      const targetId = btn.getAttribute('data-mobile-toggle');
      const target = document.getElementById(targetId);
      if (!target) return;

      btn.addEventListener('click', () => {
        target.classList.toggle('hidden');
        btn.querySelectorAll('[data-mobile-icon]').forEach((icon) => {
          icon.classList.toggle('hidden');
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach((tabs) => {
      const defaultTab = tabs.getAttribute('data-tabs-default');
      const triggers = tabs.querySelectorAll('[data-tab-target]');
      const panels = tabs.querySelectorAll('[data-tab-panel]');

      function activate(tabId) {
        triggers.forEach((trigger) => {
          const isActive = trigger.getAttribute('data-tab-target') === tabId;
          trigger.classList.toggle('tab-active', isActive);
        });
        panels.forEach((panel) => {
          const isActive = panel.getAttribute('data-tab-panel') === tabId;
          panel.classList.toggle('hidden', !isActive);
        });
      }

      triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
          activate(trigger.getAttribute('data-tab-target'));
        });
      });

      if (defaultTab) {
        activate(defaultTab);
      } else if (triggers.length) {
        activate(triggers[0].getAttribute('data-tab-target'));
      }
    });
  }

  function showErrorNotification(message) {
    const toast = document.createElement('div');
    toast.className = 'error-toast';
    toast.innerHTML = `
      <i data-lucide="alert-circle"></i>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => toast.remove(), 5000);
  }

  function showFieldError(input, message) {
    const container = input.closest('form')?.querySelector(`[data-error-for="${input.id}"]`);
    if (container) {
      container.classList.remove('hidden');
      const text = container.querySelector('.error-text');
      if (text) text.textContent = message;
    }
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(input) {
    const container = input.closest('form')?.querySelector(`[data-error-for="${input.id}"]`);
    if (container) {
      container.classList.add('hidden');
      const text = container.querySelector('.error-text');
      if (text) text.textContent = '';
    }
    input.removeAttribute('aria-invalid');
  }

  function setLoadingState(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (!submitBtn) return;
    if (submitBtn.dataset.originalLabel === undefined) {
      submitBtn.dataset.originalLabel = submitBtn.innerHTML;
    }

    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
    submitBtn.innerHTML = '<i data-lucide="loader-2" class="h-4 w-4 animate-spin"></i> Processing...';
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      submitBtn.innerHTML = submitBtn.dataset.originalLabel;
      if (window.lucide) window.lucide.createIcons();
    }, 5000);
  }

  function initValidation() {
    document.querySelectorAll('form').forEach((form) => {
      const inputs = form.querySelectorAll('input, textarea, select');
      inputs.forEach((input) => {
        input.addEventListener('input', () => clearFieldError(input));
      });

      form.addEventListener('submit', (event) => {
        let isValid = true;
        inputs.forEach((input) => {
          if (input.required && !input.checkValidity()) {
            isValid = false;
            showFieldError(input, input.validationMessage);
          }
        });

        if (!isValid) {
          event.preventDefault();
          return;
        }

        setLoadingState(form);
      });
    });
  }

  function initFileUploads() {
    document.querySelectorAll('input[type="file"][data-file-upload]').forEach((input) => {
      const placeholder = input.dataset.placeholder || 'Click to upload CSV or drag and drop';
      const label = document.querySelector(`[data-file-name="${input.id}"]`);

      input.addEventListener('change', () => {
        const file = input.files && input.files[0];
        if (!file) {
          if (label) label.textContent = placeholder;
          return;
        }

        if (!file.name.toLowerCase().endsWith('.csv')) {
          showErrorNotification('Please upload a CSV file.');
          input.value = '';
          if (label) label.textContent = placeholder;
          return;
        }

        if (file.size > 5 * 1024 * 1024) {
          showErrorNotification('File size must be less than 5MB.');
          input.value = '';
          if (label) label.textContent = placeholder;
          return;
        }

        if (label) label.textContent = file.name;
      });
    });
  }

  function initCreditSelector() {
    document.querySelectorAll('[data-credit-selector]').forEach((container) => {
      const displayPrice = container.querySelector('[data-credit-price]');
      const displayCredits = container.querySelector('[data-credit-amount]');
      const displayPer = container.querySelector('[data-credit-per]');

      container.querySelectorAll('[data-credit-bundle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const price = btn.getAttribute('data-price');
          const credits = btn.getAttribute('data-credits');
          const per = btn.getAttribute('data-per');

          container.querySelectorAll('[data-credit-bundle]').forEach((other) => {
            other.classList.remove('border-primary', 'bg-primary/5', 'shadow-lg', 'shadow-primary/20');
          });
          btn.classList.add('border-primary', 'bg-primary/5', 'shadow-lg', 'shadow-primary/20');

          if (displayPrice) displayPrice.textContent = `$${price}`;
          if (displayCredits) displayCredits.textContent = `${Number(credits).toLocaleString()} Credits`;
          if (displayPer) displayPer.textContent = `$${Number(per).toFixed(Number(per) >= 0.1 ? 2 : 4)}/credit`;
        });
      });
    });
  }

  function initGlobalErrorHandlers() {
    window.addEventListener('error', (event) => {
      console.error('Uncaught error:', event.error || event.message);
      showErrorNotification('An unexpected error occurred. Please refresh the page.');
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
      showErrorNotification('An unexpected error occurred. Please try again.');
    });
  }

  function initLucide() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        if (window.lucide) window.lucide.createIcons();
      });
    } else if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  initThemePreference();
  initMobileNav();
  initTabs();
  initValidation();
  initFileUploads();
  initCreditSelector();
  initGlobalErrorHandlers();
  initLucide();
})();
