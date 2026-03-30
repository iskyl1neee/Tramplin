(() => {
  const state = {
    items: [],
    requestedOpenId: null,
    autoOpenedId: null,
  };
  const FAVORITES_KEY = 'tramplin_favorite_vacancies';

  function getLang() {
    return document.getElementById('langEn')?.classList.contains('active') ? 'en' : 'ru';
  }

  function getStoredToken() {
    return localStorage.getItem('tramplin_token') || sessionStorage.getItem('tramplin_token');
  }

  function getStoredUserRole() {
    try {
      const raw = localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.role || null;
    } catch {
      return null;
    }
  }

  function getFavoriteIds() {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.map((id) => Number(id)).filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  function isFavorite(vacancyId) {
    return getFavoriteIds().includes(Number(vacancyId));
  }

  function toggleFavorite(vacancyId) {
    const lang = getLang();
    const vacancy = state.items.find((item) => item.id === vacancyId);
    const favorites = new Set(getFavoriteIds());

    if (favorites.has(vacancyId)) {
      favorites.delete(vacancyId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
      renderLiveCards();
      alert(lang === 'ru' ? 'Вакансия удалена из избранного.' : 'Vacancy removed from favorites.');
      return;
    }

    favorites.add(vacancyId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
    renderLiveCards();
    alert(
      lang === 'ru'
        ? `Вакансия "${vacancy?.title?.ru || ''}" добавлена в избранное.`
        : `Vacancy "${vacancy?.title?.en || ''}" added to favorites.`
    );
  }

  function normalizeOpportunity(item) {
    return {
      id: item.id,
      ownerId: item.owner_id,
      type: item.type || 'vacancy',
      title: { ru: item.title, en: item.title },
      company: { ru: item.company, en: item.company },
      salary: {
        ru: item.salary || 'По договоренности',
        en: item.salary || 'Negotiable',
      },
      location: {
        ru: item.location || 'Не указано',
        en: item.location || 'Not specified',
      },
      tags: {
        ru: Array.isArray(item.tags) ? item.tags : [],
        en: Array.isArray(item.tags) ? item.tags : [],
      },
      fullDesc: { ru: item.fullDesc || '', en: item.fullDesc || '' },
      requirements: {
        ru: Array.isArray(item.requirements) ? item.requirements : [],
        en: Array.isArray(item.requirements) ? item.requirements : [],
      },
      conditions: {
        ru: Array.isArray(item.conditions) ? item.conditions : [],
        en: Array.isArray(item.conditions) ? item.conditions : [],
      },
    };
  }

  function readRequestedOpenId() {
    const params = new URLSearchParams(window.location.search);
    const raw = Number(params.get('open') || 0);
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }

  function renderEmptyState() {
    const grid = document.getElementById('vacanciesGrid');
    if (!grid) return;
    const lang = getLang();
    grid.innerHTML = `<div class="no-results">${lang === 'ru' ? 'Пока нет опубликованных вакансий.' : 'No live vacancies yet.'}</div>`;
  }

  function renderLiveCards() {
    const grid = document.getElementById('vacanciesGrid');
    if (!grid) return;

    const lang = getLang();
    if (!state.items.length) {
      renderEmptyState();
      return;
    }

    const role = getStoredUserRole();
    const employerView = role === 'employer';

    grid.innerHTML = state.items.map((vac) => `
      <div class="vacancy-card live-vacancy-card" data-id="${vac.id}" data-live-vacancy-id="${vac.id}">
        <h3>${vac.title[lang]}</h3>
        <div class="company"><i data-lucide="building-2" width="18" height="18"></i> ${vac.company[lang]}</div>
        <div class="company"><i data-lucide="map-pin" width="18" height="18"></i> ${vac.location[lang]}</div>
        <div class="salary">${vac.salary[lang]}</div>
        <div class="tags">
          ${vac.tags[lang].map((tag) => `<span class="tag"><i data-lucide="tag" width="14" height="14"></i>${tag}</span>`).join('')}
        </div>
        <div class="vacancy-card-actions">
          ${employerView ? '' : `
          <button class="btn-favorite-card${isFavorite(vac.id) ? ' active' : ''}" type="button" data-id="${vac.id}">
            <span class="action-glyph" aria-hidden="true">♡</span>
            <span class="action-label">${lang === 'ru' ? 'Избранное' : 'Favorite'}</span>
          </button>
          <button class="btn-apply-card" type="button" data-id="${vac.id}">
            <span class="action-glyph" aria-hidden="true">✈</span>
            <span class="action-label">${lang === 'ru' ? 'Откликнуться' : 'Apply'}</span>
          </button>
          `}
          <button class="btn-contact-card" type="button" data-id="${vac.id}">
            <span class="action-glyph" aria-hidden="true">✉</span>
            <span class="action-label">${lang === 'ru' ? 'Связаться' : 'Contact'}</span>
          </button>
          <button class="btn-share-card" type="button" data-id="${vac.id}">
            <span class="action-glyph" aria-hidden="true">↗</span>
            <span class="action-label">${lang === 'ru' ? 'Поделиться' : 'Share'}</span>
          </button>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
    bindLiveCardActions();
  }

  function saveApplicationRecord(record) {
    const key = 'tramplin_applications';
    const raw = localStorage.getItem(key) || '[]';
    let items = [];
    try {
      items = JSON.parse(raw);
    } catch {
      items = [];
    }

    const normalized = {
      opportunity_id: Number(record.opportunity_id),
      company_name: record.company_name || 'Company',
      title: record.title || record.opportunity_title || 'Opportunity',
      opportunity_title: record.opportunity_title || record.title || 'Opportunity',
      applied_at: record.applied_at || record.created_at || new Date().toISOString(),
      created_at: record.created_at || record.applied_at || new Date().toISOString(),
      status: record.status || 'pending',
    };

    const next = [
      normalized,
      ...items.filter((item) => Number(item.opportunity_id) !== normalized.opportunity_id),
    ];
    localStorage.setItem(key, JSON.stringify(next));
  }

  async function applyToVacancy(vacancyId) {
    const lang = getLang();
    const token = getStoredToken();

    if (!token) {
      if (typeof window.openModal === 'function') window.openModal('loginModal');
      return;
    }

    if (getStoredUserRole() !== 'seeker') {
      alert(lang === 'ru' ? 'Отклики доступны только соискателям.' : 'Only seekers can apply.');
      return;
    }

    try {
      const response = await fetch('/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ opportunity_id: vacancyId }),
      });
      const payload = await response.json().catch(() => ({}));
      const vacancy = state.items.find((item) => item.id === vacancyId);
      if (!response.ok) {
        throw new Error(
          typeof payload.detail === 'string'
            ? payload.detail
            : (lang === 'ru' ? 'Не удалось отправить отклик.' : 'Could not send application.')
        );
      }

      alert(lang === 'ru' ? 'Отклик отправлен.' : 'Application sent.');
      saveApplicationRecord({
        opportunity_id: payload.opportunity_id || vacancyId,
        company_name: payload.company_name || vacancy?.company?.ru || vacancy?.company?.en || 'Company',
        opportunity_title: payload.opportunity_title || vacancy?.title?.ru || vacancy?.title?.en || 'Opportunity',
        created_at: payload.created_at || new Date().toISOString(),
        status: payload.status || 'pending',
      });
      window.dispatchEvent(new CustomEvent('tramplin:application-created'));
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : (lang === 'ru' ? 'Не удалось отправить отклик.' : 'Could not send application.')
      );
    }
  }

  function openDetails(vacancyId) {
    const lang = getLang();
    const vacancy = state.items.find((item) => item.id === vacancyId);
    if (!vacancy) return;

    const title = document.getElementById('detailTitle');
    const company = document.getElementById('detailCompany');
    const body = document.getElementById('detailBody');
    if (!title || !company || !body) return;

    title.textContent = vacancy.title[lang];
    company.innerHTML = `<i data-lucide="building-2" width="18" height="18"></i> ${vacancy.company[lang]}`;
    const employerView = getStoredUserRole() === 'employer';
    body.innerHTML = `
      <div class="detail-salary">${vacancy.salary[lang]}</div>
      <div class="detail-tags">
        ${vacancy.tags[lang].map((tag) => `<span class="tag"><i data-lucide="tag" width="16" height="16"></i>${tag}</span>`).join('')}
      </div>
      <div class="detail-section">
        <h3><i data-lucide="map-pin" width="20" height="20"></i> ${lang === 'ru' ? 'Локация' : 'Location'}</h3>
        <p>${vacancy.location[lang]}</p>
      </div>
      <div class="detail-section">
        <h3><i data-lucide="file-text" width="20" height="20"></i> ${lang === 'ru' ? 'О вакансии' : 'About'}</h3>
        <p>${vacancy.fullDesc[lang] || (lang === 'ru' ? 'Описание не указано.' : 'No description provided.')}</p>
      </div>
      <div class="detail-section">
        <h3><i data-lucide="check-circle" width="20" height="20"></i> ${lang === 'ru' ? 'Требования' : 'Requirements'}</h3>
        <ul>${vacancy.requirements[lang].map((req) => `<li>${req}</li>`).join('') || `<li>${lang === 'ru' ? 'Не указаны' : 'Not specified'}</li>`}</ul>
      </div>
      <div class="detail-section">
        <h3><i data-lucide="star" width="20" height="20"></i> ${lang === 'ru' ? 'Условия' : 'Conditions'}</h3>
        <ul>${vacancy.conditions[lang].map((cond) => `<li>${cond}</li>`).join('') || `<li>${lang === 'ru' ? 'Не указаны' : 'Not specified'}</li>`}</ul>
      </div>
      <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:24px;">
        ${employerView ? '' : `<button class="btn-apply" id="applyFromLiveDetail">${lang === 'ru' ? 'Откликнуться' : 'Apply'}</button>`}
        <button class="btn-contact-card" id="contactFromLiveDetail">${lang === 'ru' ? 'Связаться' : 'Contact'}</button>
        <button class="btn-share-card" id="shareFromLiveDetail">${lang === 'ru' ? 'Поделиться' : 'Share'}</button>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
    document.getElementById('applyFromLiveDetail')?.addEventListener('click', () => {
      applyToVacancy(vacancyId);
    });
    document.getElementById('contactFromLiveDetail')?.addEventListener('click', () => {
      openChatWithOwner(vacancy);
    });
    document.getElementById('shareFromLiveDetail')?.addEventListener('click', () => {
      shareVacancy(vacancy);
    });

    if (typeof window.openModal === 'function') window.openModal('detailModal');
  }

  function maybeOpenRequestedVacancy() {
    if (!state.requestedOpenId || state.autoOpenedId === state.requestedOpenId) {
      return;
    }

    const vacancy = state.items.find((item) => item.id === state.requestedOpenId);
    if (!vacancy) {
      return;
    }

    state.autoOpenedId = state.requestedOpenId;
    openDetails(vacancy.id);
  }

  function getVacancyShareUrl(vacancy) {
    const target = new URL('job.html', window.location.href);
    target.searchParams.set('type', vacancy.type || 'vacancy');
    target.searchParams.set('open', String(vacancy.id));
    return target.toString();
  }

  async function shareVacancy(vacancy) {
    const lang = getLang();
    const token = getStoredToken();
    if (!token) {
      if (typeof window.openModal === 'function') window.openModal('loginModal');
      return;
    }

    if (typeof window.shareOpportunityViaChat !== 'function') {
      alert(lang === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
      return;
    }

    if (typeof window.closeModal === 'function') window.closeModal('detailModal');

    await window.shareOpportunityViaChat({
      id: vacancy.id,
      type: vacancy.type,
      title: vacancy.title[lang],
      company: vacancy.company[lang],
      location: vacancy.location[lang],
      url: getVacancyShareUrl(vacancy),
    });
  }

  async function openChatWithOwner(vacancy) {
    const lang = getLang();
    const token = getStoredToken();
    if (!token) {
      if (typeof window.openModal === 'function') window.openModal('loginModal');
      return;
    }

    try {
      const response = await fetch('/chat/threads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          participant_user_id: vacancy.ownerId,
          opening_message: lang === 'ru'
            ? `Здравствуйте! Хочу обсудить вакансию "${vacancy.title.ru}".`
            : `Hello! I would like to discuss the vacancy "${vacancy.title.en}".`,
        }),
      });

      if (!response.ok) {
        throw new Error(lang === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.');
      }

      if (typeof window.closeModal === 'function') window.closeModal('detailModal');
      window.dispatchEvent(new CustomEvent('tramplin:open-chat-widget'));
    } catch (error) {
      alert(error instanceof Error ? error.message : (lang === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
    }
  }

  function bindLiveCardActions() {
    document.querySelectorAll('[data-live-vacancy-id] .btn-favorite-card[data-id]').forEach((button) => {
      if (button.dataset.bound === '1') return;
      button.dataset.bound = '1';
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleFavorite(Number(button.dataset.id));
      });
    });

    document.querySelectorAll('[data-live-vacancy-id] .btn-apply-card[data-id]').forEach((button) => {
      if (button.dataset.bound === '1') return;
      button.dataset.bound = '1';
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        applyToVacancy(Number(button.dataset.id));
      });
    });

    document.querySelectorAll('[data-live-vacancy-id] .btn-contact-card[data-id]').forEach((button) => {
      if (button.dataset.bound === '1') return;
      button.dataset.bound = '1';
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        const vacancy = state.items.find((item) => item.id === Number(button.dataset.id));
        if (vacancy) openChatWithOwner(vacancy);
      });
    });

    document.querySelectorAll('[data-live-vacancy-id] .btn-share-card[data-id]').forEach((button) => {
      if (button.dataset.bound === '1') return;
      button.dataset.bound = '1';
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        const vacancy = state.items.find((item) => item.id === Number(button.dataset.id));
        if (vacancy) {
          shareVacancy(vacancy).catch((error) => {
            alert(error instanceof Error ? error.message : (getLang() === 'ru' ? 'Не удалось поделиться карточкой.' : 'Could not share the card.'));
          });
        }
      });
    });

    document.querySelectorAll('[data-live-vacancy-id]').forEach((card) => {
      if (card.dataset.bound === '1') return;
      card.dataset.bound = '1';
      card.addEventListener('click', (event) => {
        if (
          event.target.closest('.btn-favorite-card') ||
          event.target.closest('.btn-apply-card') ||
          event.target.closest('.btn-contact-card') ||
          event.target.closest('.btn-share-card')
        ) return;
        openDetails(Number(card.dataset.id));
      });
    });
  }

  async function loadLiveVacancies() {
    try {
      const response = await fetch('/opportunities?type=vacancy');
      if (!response.ok) {
        state.items = [];
        renderEmptyState();
        return;
      }

      const data = await response.json().catch(() => ({}));
      const items = Array.isArray(data.items) ? data.items : [];
      state.items = items.map(normalizeOpportunity);
      renderLiveCards();
      maybeOpenRequestedVacancy();
    } catch {
      state.items = [];
      renderEmptyState();
    }
  }

  function installObserver() {
    const grid = document.getElementById('vacanciesGrid');
    if (!grid) return;
    const observer = new MutationObserver(() => {
      if (!state.items.length) return;
      if (!grid.querySelector('[data-live-vacancy-id]')) {
        renderLiveCards();
      }
    });
    observer.observe(grid, { childList: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    state.requestedOpenId = readRequestedOpenId();
    loadLiveVacancies();
    installObserver();
    window.addEventListener('load', () => setTimeout(renderLiveCards, 50));
    document.getElementById('langRu')?.addEventListener('click', () => setTimeout(renderLiveCards, 50));
    document.getElementById('langEn')?.addEventListener('click', () => setTimeout(renderLiveCards, 50));
  });
})();
