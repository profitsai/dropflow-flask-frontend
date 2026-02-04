(() => {
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }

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

  const dialogs = {};
  document.querySelectorAll('[data-dialog]').forEach((dialog) => {
    dialogs[dialog.getAttribute('data-dialog')] = dialog;
  });

  function openDialog(id) {
    const dialog = dialogs[id];
    if (!dialog) return;
    dialog.querySelector('.dialog-backdrop')?.classList.add('active');
    dialog.querySelector('.dialog-content')?.classList.add('active');
  }

  function closeDialog(id) {
    const dialog = dialogs[id];
    if (!dialog) return;
    dialog.querySelector('.dialog-backdrop')?.classList.remove('active');
    dialog.querySelector('.dialog-content')?.classList.remove('active');
  }

  document.querySelectorAll('[data-dialog-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => openDialog(trigger.getAttribute('data-dialog-open')));
  });

  document.querySelectorAll('[data-dialog-close]').forEach((trigger) => {
    trigger.addEventListener('click', () => closeDialog(trigger.getAttribute('data-dialog-close')));
  });

  document.querySelectorAll('.dialog-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', () => {
      const dialogId = backdrop.closest('[data-dialog]')?.getAttribute('data-dialog');
      if (dialogId) closeDialog(dialogId);
    });
  });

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

  if (window.lucide) {
    window.lucide.createIcons();
  }
})();
