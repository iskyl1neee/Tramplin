(() => {
  function getLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'ru';
  }

  function getVacancyTitle(vacancyId) {
    const card = document.querySelector(`.vacancy-card[data-id="${vacancyId}"] h3`);
    return card?.textContent?.trim() || '';
  }

  async function openVacancyChat(vacancyId) {
    const lang = getLang();

    if (typeof window.startHireChatWithIdentity !== 'function') {
      alert(lang === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
      return;
    }

    const identity = typeof window.getVacancyChatIdentity === 'function'
      ? window.getVacancyChatIdentity(vacancyId)
      : 'team@codeforge.local';

    try {
      const title = getVacancyTitle(vacancyId);
      await window.startHireChatWithIdentity(
        identity,
        lang === 'ru'
          ? `Здравствуйте! Хочу обсудить вакансию "${title}".`
          : `Hello! I would like to discuss the vacancy "${title}".`
      );
    } catch (error) {
      alert(error instanceof Error ? error.message : (lang === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
    }
  }

  function ensureCardButton(card) {
    const detailsButton = card.querySelector('.btn-details');
    if (!detailsButton || card.querySelector('.btn-contact-card')) return;

    const vacancyId = Number(card.getAttribute('data-id'));
    if (!vacancyId) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-contact-card';
    button.textContent = getLang() === 'ru' ? 'Связаться' : 'Contact';
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      openVacancyChat(vacancyId);
    });

    const actions = document.createElement('div');
    actions.className = 'vacancy-card-actions';

    detailsButton.parentNode.insertBefore(actions, detailsButton);
    actions.appendChild(detailsButton);
    actions.appendChild(button);
  }

  function enhanceVacancyCards() {
    document.querySelectorAll('.vacancy-card').forEach(ensureCardButton);
  }

  function installEnhancer() {
    const originalRender = typeof window.renderVacancies === 'function' ? window.renderVacancies : null;
    if (originalRender && !window.__hireChatVacancyPatchInstalled) {
      window.renderVacancies = function patchedRenderVacancies(...args) {
        const result = originalRender.apply(this, args);
        enhanceVacancyCards();
        return result;
      };
      window.__hireChatVacancyPatchInstalled = true;
    }

    enhanceVacancyCards();

    const grid = document.getElementById('vacanciesGrid');
    if (grid && !window.__hireChatVacancyObserverInstalled) {
      const observer = new MutationObserver(() => enhanceVacancyCards());
      observer.observe(grid, { childList: true, subtree: true });
      window.__hireChatVacancyObserverInstalled = true;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installEnhancer);
  } else {
    installEnhancer();
  }
})();
