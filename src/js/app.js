/**
 * Main Application Controller (Pure Vanilla ES6 Modules)
 * Connected directly to live Firebase Auth & Firestore (llm-new-4467e).
 */

import { t } from './i18n.js';
import { INITIAL_SETTINGS } from './courses-data.js';
import { escapeHtml, iconSvg, buildWhatsAppLink } from './icons.js';
import {
  normalizeSriLankanPhone,
  restoreLiveStudentSession,
  loginStudentWithPhone,
  loginAdminWithPassword,
  isFirebaseAdminUser,
  subscribeAuthState,
  logoutCurrentSession,
} from './auth.js';
import {
  subscribeStorefront,
  fetchCashbookFromFirestore,
  saveCashbookEntryToFirestore,
  deleteCashbookEntryFromFirestore,
} from './store.js';
import { renderStorefront, renderCourseDetail } from './ui-storefront.js';
import {
  renderAdminDashboard,
  bindAdminEvents,
  loadAdminCollections,
} from './ui-admin.js';
import {
  loadCompletedCourseIds,
  toggleCourseCompleted,
  getTodayIsoDate,
  getCashbookScopeKey,
  sortCashbookEntries,
  loadCachedCashbook,
  saveCachedCashbook,
} from './engagement.js';
import {
  renderToolsPage,
  bindToolsPageEvents,
  renderCertificateModal,
  renderAccountModal,
} from './ui-modals.js';

function resolveAffiliateRef() {
  const params = new URLSearchParams(window.location.search);
  const queryRef = (params.get('ref') || params.get('Ref') || params.get('REF') || '').trim();
  if (queryRef) {
    localStorage.setItem('saviya_ref_code', queryRef);
    return queryRef;
  }
  return (localStorage.getItem('saviya_ref_code') || '').trim();
}

const state = {
  lang: localStorage.getItem('saviya_lang') || 'si',
  view: 'home', // 'home' | 'course' | 'tools' | 'admin'
  selectedCourseId: null,
  selectedCategory: 'ALL',
  searchQuery: '',
  refCode: resolveAffiliateRef(),
  completedCourseIds: loadCompletedCourseIds(),
  courses: [],
  reviews: [],
  coursesLoading: true,
  settings: INITIAL_SETTINGS,
  studentSession: null,
  isAdmin: false,
  authModalOpen: false,
  activeMobTab: 'home', // 'home' | 'free' | 'tools' | 'account'
};

const toolsUi = {
  activeTool: 'cashbook', // 'cashbook' | 'calculator'
  calcCost: '120',
  calcPrice: '250',
  calcQty: '20',
  cashbookScope: '',
  cashbookEntries: [],
  cashbookDate: getTodayIsoDate(),
  cashbookType: 'income',
  cashbookNote: '',
  cashbookAmount: '',
  cashbookMonth: 'ALL',
};

const adminState = {
  activeTab: 'overview',
  users: [],
  reviews: [],
  employees: [],
  userSearch: '',
  editingCourseId: null,
  confirmDeleteCourseId: null,
  loading: false,
};

function showToast(message, isError = false) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `pointer-events-auto max-w-sm rounded-xl px-4 py-3 shadow-lg text-xs font-semibold flex items-center justify-between gap-3 transition-all ${
    isError ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white'
  }`;
  el.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button class="opacity-70 hover:opacity-100 shrink-0" aria-label="Close">✕</button>
  `;
  el.querySelector('button').addEventListener('click', () => el.remove());
  root.appendChild(el);
  setTimeout(() => el.remove(), 4500);
}

function getActiveSiteName() {
  if (state.lang === 'si') {
    return state.settings.siteNameSi || state.settings.siteNameEn || t('si', 'brandName');
  }
  return state.settings.siteNameEn || state.settings.siteNameSi || t('en', 'brandName');
}

function applyBrandLogo(containerEl, siteName, logoUrl) {
  if (!containerEl) return;
  if (logoUrl) {
    containerEl.classList.remove('bg-[#0F766E]', 'text-white');
    containerEl.classList.add('bg-white', 'border', 'border-[#E2E8F0]');
    containerEl.innerHTML = `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(siteName)}" referrerpolicy="no-referrer" class="w-full h-full object-cover" />`;
  } else {
    containerEl.classList.add('bg-[#0F766E]', 'text-white');
    containerEl.classList.remove('bg-white', 'border', 'border-[#E2E8F0]');
    containerEl.textContent = (siteName || 'S').charAt(0).toUpperCase();
  }
}

const DEFAULT_FAVICON_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232EC4B6'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='34' font-family='sans-serif' font-weight='bold'%3ES%3C/text%3E%3C/svg%3E";

function syncDocumentFavicon(faviconUrl) {
  const cleanUrl = String(faviconUrl || '').trim();
  const faviconEl = document.getElementById('dynamic-favicon');
  if (faviconEl) {
    if (cleanUrl) {
      faviconEl.setAttribute('href', cleanUrl);
      if (cleanUrl.startsWith('data:image/png')) {
        faviconEl.setAttribute('type', 'image/png');
      } else if (cleanUrl.startsWith('data:image/svg+xml') || /\.svg(\?|$)/i.test(cleanUrl)) {
        faviconEl.setAttribute('type', 'image/svg+xml');
      } else {
        faviconEl.removeAttribute('type');
      }
    } else {
      faviconEl.setAttribute('type', 'image/svg+xml');
      faviconEl.setAttribute('href', DEFAULT_FAVICON_SVG);
    }
  }

  const appleIconEl = document.getElementById('dynamic-apple-icon');
  if (appleIconEl) {
    appleIconEl.setAttribute('href', cleanUrl);
  }
}

function renderShellLabels() {
  const lang = state.lang;
  document.documentElement.lang = lang;
  const siteName = getActiveSiteName();
  const logoUrl = state.settings.siteLogoUrl || '';

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Dynamic Header & Footer Site Logo + Name
  setText('header-brand-title', siteName);
  setText('footer-brand-title', siteName);
  applyBrandLogo(document.getElementById('header-brand-logo-wrap'), siteName, logoUrl);
  applyBrandLogo(document.getElementById('footer-brand-logo-wrap'), siteName, logoUrl);

  // Sync browser tab favicon & document title cleanly in real time
  syncDocumentFavicon(state.settings.faviconUrl);
  document.title = `${siteName} — ${lang === 'si' ? 'ව්‍යාපාර පුහුණු පාඨමාලා' : 'Small Business Micro-Courses'}`;

  // Desktop Header & Footer Navigation Links
  setText('nav-link-home', t(lang, 'navHome'));
  setText('nav-link-packages', t(lang, 'navPackages'));
  setText('nav-link-tools', t(lang, 'navTools'));
  setText('footer-link-home', t(lang, 'navHome'));
  setText('footer-link-packages', t(lang, 'navPackages'));
  setText('footer-link-tools', t(lang, 'navTools'));

  const setNavActive = (id, active) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('text-slate-900', active);
    el.classList.toggle('font-bold', active);
    el.classList.toggle('text-slate-600', !active);
  };
  setNavActive('nav-link-home', state.view === 'home' || state.view === 'course');
  setNavActive('nav-link-tools', state.view === 'tools');

  setText('lang-toggle-label', t(lang, 'langToggle'));

  // Mobile 4-tab bottom nav labels + active state highlight
  setText('mob-lbl-home', t(lang, 'navHome'));
  setText('mob-lbl-free', t(lang, 'navFree'));
  setText('mob-lbl-tools', t(lang, 'mobNavTools'));
  setText('mob-lbl-account', state.isAdmin ? t(lang, 'navAdmin') : t(lang, 'navAccount'));

  const setMobActive = (id, active) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('text-[#0F766E]', active);
    el.classList.toggle('text-slate-500', !active);
    el.setAttribute('aria-current', active ? 'page' : 'false');
    const indicator = el.querySelector('[data-mob-indicator]');
    if (indicator) {
      indicator.classList.toggle('hidden', !active);
    }
  };
  const currentTab =
    state.view === 'tools'
      ? 'tools'
      : state.view === 'admin'
        ? 'account'
        : state.activeMobTab === 'free' && state.view === 'home'
          ? 'free'
          : 'home';
  setMobActive('mob-btn-home', currentTab === 'home');
  setMobActive('mob-btn-free', currentTab === 'free');
  setMobActive('mob-btn-tools', currentTab === 'tools');
  setMobActive('mob-btn-account', currentTab === 'account');

  // Plan-aware navigation & All-Access Active header badge
  const isBundleMember =
    !state.isAdmin &&
    Boolean(
      state.studentSession?.active &&
        (state.studentSession.plan === 'bundle' || state.studentSession.plan === 'all')
    );
  const hidePackagesNav = state.isAdmin || isBundleMember;

  document.getElementById('nav-link-packages')?.classList.toggle('hidden', hidePackagesNav);
  document.getElementById('footer-link-packages')?.classList.toggle('hidden', hidePackagesNav);

  const bundleBadgeEl = document.getElementById('header-bundle-badge');
  if (bundleBadgeEl) {
    bundleBadgeEl.textContent = t(lang, 'allAccessActiveBadge');
    if (isBundleMember) {
      bundleBadgeEl.classList.remove('hidden');
      bundleBadgeEl.classList.add('hidden', 'sm:inline-flex');
    } else {
      bundleBadgeEl.classList.add('hidden');
      bundleBadgeEl.classList.remove('sm:inline-flex');
    }
  }

  // Header Login / Account / Sign Out buttons (ultra-clean on <640px mobile)
  const authBtn = document.getElementById('header-auth-btn');
  const authLabel = document.getElementById('header-auth-label');
  const adminQuickBtn = document.getElementById('header-admin-btn');
  const logoutBtn = document.getElementById('header-logout-btn');
  const logoutLabel = document.getElementById('header-logout-label');

  if (logoutLabel) logoutLabel.textContent = t(lang, 'logoutBtn');
  if (logoutBtn) {
    logoutBtn.setAttribute('aria-label', t(lang, 'logoutBtn'));
    logoutBtn.setAttribute('title', t(lang, 'logoutBtn'));
  }

  if (state.isAdmin) {
    if (authLabel) authLabel.textContent = '0777101011';
    if (authBtn) {
      authBtn.classList.remove('inline-flex');
      authBtn.classList.add('hidden', 'sm:inline-flex');
    }
    if (adminQuickBtn) {
      adminQuickBtn.classList.remove('inline-flex');
      adminQuickBtn.classList.add('hidden', 'sm:inline-flex');
      adminQuickBtn.textContent = t(lang, 'adminBtn');
    }
    if (logoutBtn) {
      logoutBtn.classList.remove('hidden', 'sm:inline-flex');
      logoutBtn.classList.add('inline-flex');
    }
  } else if (state.studentSession) {
    if (authLabel) authLabel.textContent = `0${state.studentSession.phone}`;
    if (authBtn) {
      authBtn.classList.remove('inline-flex');
      authBtn.classList.add('hidden', 'sm:inline-flex');
    }
    if (adminQuickBtn) {
      adminQuickBtn.classList.add('hidden');
      adminQuickBtn.classList.remove('inline-flex', 'sm:inline-flex');
    }
    if (logoutBtn) {
      logoutBtn.classList.remove('hidden', 'sm:inline-flex');
      logoutBtn.classList.add('inline-flex');
    }
  } else {
    if (authLabel) authLabel.textContent = t(lang, 'loginBtn');
    if (authBtn) {
      authBtn.classList.remove('hidden', 'sm:inline-flex');
      authBtn.classList.add('inline-flex');
    }
    if (adminQuickBtn) {
      adminQuickBtn.classList.add('hidden');
      adminQuickBtn.classList.remove('inline-flex', 'sm:inline-flex');
    }
    if (logoutBtn) {
      logoutBtn.classList.add('hidden');
      logoutBtn.classList.remove('inline-flex', 'sm:inline-flex');
    }
  }

  if (authBtn) {
    authBtn.setAttribute('aria-label', authLabel?.textContent || t(lang, 'loginBtn'));
    authBtn.setAttribute('title', authLabel?.textContent || t(lang, 'loginBtn'));
  }

  // Sticky Floating WhatsApp Button & Footer WhatsApp link synced dynamically with Firestore settings/general
  const helpMsg =
    lang === 'si'
      ? `හලෝ ${siteName}! පාඨමාලා සහ පැකේජ පිළිබඳව විස්තර දැනගැනීමට අවශ්‍යයි.`
      : `Hi ${siteName}! I would like to get more information about your courses and packages.`;
  const waHref = buildWhatsAppLink(state.settings.whatsappNumber, helpMsg, state.refCode);

  const footerWaLink = document.getElementById('footer-whatsapp-link');
  if (footerWaLink) footerWaLink.setAttribute('href', waHref);

  const floatingWaBtn = document.getElementById('floating-whatsapp-btn');
  const floatingWaLabel = document.getElementById('floating-whatsapp-label');
  if (floatingWaLabel) {
    floatingWaLabel.textContent = t(lang, 'floatingWhatsappLabel');
  }
  if (floatingWaBtn) {
    const isAdminView = state.view === 'admin' && state.isAdmin;
    floatingWaBtn.classList.toggle('hidden', isAdminView);
    floatingWaBtn.setAttribute('href', waHref);
  }
}

function renderMainContent() {
  renderShellLabels();
  const main = document.getElementById('main-viewport');
  if (!main) return;

  if (state.view === 'admin' && state.isAdmin) {
    main.innerHTML = renderAdminDashboard(adminState, state);
    bindAdminEvents({
      container: main,
      adminState,
      appState: state,
      rerender: renderMainContent,
      notify: showToast,
    });
    return;
  }

  if (state.view === 'tools') {
    main.innerHTML = renderToolsPage(state, toolsUi);
    bindStorefrontEvents(main);
    bindToolsPageEvents(main, state, toolsUi, {
      rerender: renderMainContent,
      notify: showToast,
      onAddCashbookEntry: handleAddCashbookEntry,
      onDeleteCashbookEntry: handleDeleteCashbookEntry,
    });
    return;
  }

  if (state.view === 'course' && state.selectedCourseId) {
    const course = state.courses.find((c) => c.id === state.selectedCourseId);
    if (course) {
      main.innerHTML = renderCourseDetail(course, state);
      bindStorefrontEvents(main);
      return;
    }
  }

  main.innerHTML = renderStorefront(state);
  bindStorefrontEvents(main);
}

function scrollToHomeSection(sectionId) {
  if (state.view !== 'home') {
    state.view = 'home';
    state.selectedCategory = 'ALL';
    state.selectedCourseId = null;
    renderMainContent();
  }
  requestAnimationFrame(() => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

function bindStorefrontEvents(container) {
  const searchInput = container.querySelector('#storefront-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderMainContent();
      const restored = document.getElementById('storefront-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });
  }

  container.querySelector('#btn-hero-free')?.addEventListener('click', () => {
    const freeEl = document.getElementById('free-courses-section') || document.getElementById('all-courses-section');
    freeEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  container.querySelector('#btn-hero-packages')?.addEventListener('click', () => {
    scrollToHomeSection('packages-section');
  });

  container.querySelectorAll('[data-open-tools-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTool = btn.getAttribute('data-open-tools-page');
      if (targetTool === 'calculator' || targetTool === 'cashbook') {
        toolsUi.activeTool = targetTool;
      }
      state.view = 'tools';
      syncCashbookForCurrentUser();
      renderMainContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const backBtn = container.querySelector('#btn-back-catalog');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      state.view = 'home';
      state.selectedCourseId = null;
      renderMainContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  container.querySelectorAll('[data-open-course]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedCourseId = el.getAttribute('data-open-course');
      state.view = 'course';
      renderMainContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  container.querySelectorAll('[data-filter-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCategory = btn.getAttribute('data-filter-cat');
      state.view = 'home';
      renderMainContent();
    });
  });

  container.querySelector('#btn-mark-completed')?.addEventListener('click', (e) => {
    const courseId = e.currentTarget.getAttribute('data-course-id');
    if (!courseId) return;
    const { completedIds, isNowCompleted } = toggleCourseCompleted(
      courseId,
      state.completedCourseIds
    );
    state.completedCourseIds = completedIds;
    renderMainContent();
    if (isNowCompleted) {
      const hasAllAccess =
        state.isAdmin ||
        Boolean(
          state.studentSession?.active &&
            (state.studentSession.plan === 'bundle' || state.studentSession.plan === 'all')
        );
      showToast(
        hasAllAccess
          ? state.lang === 'si'
            ? 'Course එක අවසන් කළා! දැන් Certificate එක Download කරගන්න පුළුවන්.'
            : 'Course marked as completed! You can now download your certificate.'
          : state.lang === 'si'
            ? 'Course එක අවසන් කළා!'
            : 'Course marked as completed!'
      );
    }
  });

  container.querySelector('#btn-open-certificate')?.addEventListener('click', (e) => {
    const courseId = e.currentTarget.getAttribute('data-course-id');
    const course = state.courses.find((c) => c.id === courseId);
    if (course) openCertificateModal(course);
  });
}

// -----------------------------------------------------------------------------
// Modal Helpers (Certificate, Account, Login)
// -----------------------------------------------------------------------------
function closeActiveModal() {
  state.authModalOpen = false;
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

function openCertificateModal(course) {
  state.authModalOpen = false;
  const root = document.getElementById('modal-root');
  renderCertificateModal(root, course, state, {
    onClose: closeActiveModal,
    onDownloaded: () => {
      showToast(
        state.lang === 'si'
          ? 'ඔබේ Certificate එක Download වුණා!'
          : 'Your PNG certificate has been downloaded!'
      );
    },
  });
}

function openAccountModal() {
  state.authModalOpen = false;
  const root = document.getElementById('modal-root');
  renderAccountModal(root, state, {
    onClose: closeActiveModal,
    onOpenTools: () => {
      closeActiveModal();
      state.view = 'tools';
      renderMainContent();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    onLogout: async () => {
      closeActiveModal();
      await logoutCurrentSession();
      state.isAdmin = false;
      state.studentSession = null;
      if (state.view === 'admin') state.view = 'home';
      renderMainContent();
      showToast(state.lang === 'si' ? 'Account එකෙන් Logout වුණා.' : 'Signed out.');
    },
  });
}

// -----------------------------------------------------------------------------
// Unified Dual-Flow Login Modal (Dynamic Brand Header)
// -----------------------------------------------------------------------------
function openAuthModal() {
  state.authModalOpen = true;
  renderAuthModal();
}

function closeAuthModal() {
  closeActiveModal();
}

function renderAuthModal() {
  const root = document.getElementById('modal-root');
  if (!root || !state.authModalOpen) return;

  const lang = state.lang;
  const siteName = getActiveSiteName();
  const logoUrl = state.settings.siteLogoUrl || '';

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto" id="auth-backdrop">
      <div class="bg-white rounded-2xl w-full max-w-md p-5 sm:p-7 shadow-xl space-y-5 relative my-auto max-h-[92vh] overflow-y-auto min-w-0">
        <button id="btn-close-auth" class="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100" aria-label="Close">
          ${iconSvg('close', 'w-5 h-5')}
        </button>

        <div class="space-y-2 pr-8">
          <div class="inline-flex items-center gap-2">
            ${
              logoUrl
                ? `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(siteName)}" referrerpolicy="no-referrer" class="w-7 h-7 rounded-lg object-cover border border-slate-200" />`
                : `<span class="w-7 h-7 rounded-lg bg-[#2EC4B6] text-white flex items-center justify-center text-xs font-bold">${escapeHtml((siteName || 'S').charAt(0).toUpperCase())}</span>`
            }
            <span class="text-xs font-semibold text-slate-500">${escapeHtml(siteName)}</span>
          </div>
          <h2 class="text-xl font-bold text-slate-900 leading-[1.45]">${escapeHtml(t(lang, 'loginModalTitle'))}</h2>
          <p class="text-[13.5px] text-slate-600 leading-[1.7]">${escapeHtml(t(lang, 'loginModalSub'))}</p>
        </div>

        <form id="unified-login-form" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-2" for="auth-phone-input">
              ${escapeHtml(t(lang, 'phoneLabel'))}
            </label>
            <input
              id="auth-phone-input"
              type="tel"
              required
              autocomplete="tel"
              placeholder="077 123 4567"
              class="w-full px-4 h-12 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
            />
            <p id="auth-phone-hint" class="text-xs text-slate-500 leading-[1.65] mt-2">
              ${escapeHtml(t(lang, 'studentHint'))}
            </p>
          </div>

          <div id="admin-password-group" class="hidden space-y-2">
            <label class="block text-xs font-semibold text-slate-700" for="auth-password-input">
              ${escapeHtml(t(lang, 'passwordLabel'))}
            </label>
            <input
              id="auth-password-input"
              type="password"
              autocomplete="current-password"
              placeholder="••••••••"
              class="w-full px-4 h-12 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3A86FF]"
            />
          </div>

          <div id="auth-error-box" class="hidden rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-700 leading-[1.7] space-y-2"></div>

          <button
            id="auth-submit-btn"
            type="submit"
            class="w-full min-h-[48px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-sm transition-colors"
          >
            ${escapeHtml(t(lang, 'loginSubmitBtn'))}
          </button>
        </form>
      </div>
    </div>
  `;

  root.querySelector('#btn-close-auth').addEventListener('click', closeAuthModal);
  root.querySelector('#auth-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'auth-backdrop') closeAuthModal();
  });

  const phoneInput = root.querySelector('#auth-phone-input');
  const passGroup = root.querySelector('#admin-password-group');
  const passInput = root.querySelector('#auth-password-input');
  const hintEl = root.querySelector('#auth-phone-hint');
  const errBox = root.querySelector('#auth-error-box');
  const submitBtn = root.querySelector('#auth-submit-btn');

  phoneInput.focus();

  phoneInput.addEventListener('input', () => {
    const norm = normalizeSriLankanPhone(phoneInput.value);
    if (norm.isAdminNumber) {
      passGroup.classList.remove('hidden');
      passInput.required = true;
      hintEl.textContent = t(lang, 'adminPassHint');
      hintEl.className = 'text-[11px] text-[#3A86FF] font-semibold mt-1.5';
    } else {
      passGroup.classList.add('hidden');
      passInput.required = false;
      passInput.value = '';
      hintEl.textContent = t(lang, 'studentHint');
      hintEl.className = 'text-[11px] text-slate-500 mt-1.5';
    }
    errBox.classList.add('hidden');
  });

  root.querySelector('#unified-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.classList.add('hidden');
    const norm = normalizeSriLankanPhone(phoneInput.value);
    if (!norm.valid) {
      errBox.textContent = t(lang, 'errInvalidPhone');
      errBox.classList.remove('hidden');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = '...';

    try {
      if (norm.isAdminNumber) {
        const pwd = passInput.value;
        if (!pwd) {
          errBox.textContent = t(lang, 'errAdminAuth');
          errBox.classList.remove('hidden');
          return;
        }
        await loginAdminWithPassword(pwd);
        await loadAdminCollections(adminState);
        state.isAdmin = true;
        state.view = 'admin';
        closeAuthModal();
        renderMainContent();
        showToast(lang === 'si' ? 'Admin Panel එකට Login වුණා!' : 'Signed in to Admin Console!');
      } else {
        const result = await loginStudentWithPhone(norm.cleanPhone);
        if (!result.ok) {
          const msg =
            result.reason === 'device_locked'
              ? t(lang, 'errDeviceLocked')
              : t(lang, 'errNotFound');
          const waUrl = buildWhatsAppLink(
            state.settings.whatsappNumber,
            result.reason === 'device_locked'
              ? `Hi Admin, please reset phone lock for my number 0${norm.cleanPhone}.`
              : `Hi! I want to activate course access for 0${norm.cleanPhone} (Rs. ${state.settings.bundlePrice} All-Access).`,
            state.refCode
          );
          errBox.innerHTML = `
            <div>${escapeHtml(msg)}</div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 font-bold text-emerald-700 underline">
              ${iconSvg('whatsapp', 'w-3.5 h-3.5')}
              <span>${escapeHtml(t(lang, 'whatsappOrderBtn'))}</span>
            </a>
          `;
          errBox.classList.remove('hidden');
          return;
        }
        state.studentSession = result.session;
        closeAuthModal();
        renderMainContent();
        showToast(lang === 'si' ? 'ඔබේ Courses ඔක්කොම Unlock වුණා!' : 'Course access unlocked!');
      }
    } catch {
      errBox.textContent = norm.isAdminNumber ? t(lang, 'errAdminAuth') : t(lang, 'errNotFound');
      errBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t(lang, 'loginSubmitBtn');
    }
  });
}

// -----------------------------------------------------------------------------
// Global Header, Footer & Mobile Navigation Bindings
// -----------------------------------------------------------------------------
function initGlobalShellBindings() {
  const goHome = () => {
    state.view = 'home';
    state.selectedCategory = 'ALL';
    state.selectedCourseId = null;
    renderMainContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goTools = () => {
    state.view = 'tools';
    syncCashbookForCurrentUser();
    renderMainContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.getElementById('header-brand-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    goHome();
  });

  document.getElementById('nav-link-home')?.addEventListener('click', goHome);
  document.getElementById('footer-link-home')?.addEventListener('click', goHome);

  document.getElementById('nav-link-packages')?.addEventListener('click', () => {
    scrollToHomeSection('packages-section');
  });
  document.getElementById('footer-link-packages')?.addEventListener('click', () => {
    scrollToHomeSection('packages-section');
  });

  document.getElementById('nav-link-tools')?.addEventListener('click', goTools);
  document.getElementById('footer-link-tools')?.addEventListener('click', goTools);

  // Language Toggle
  document.getElementById('lang-toggle-btn')?.addEventListener('click', () => {
    state.lang = state.lang === 'si' ? 'en' : 'si';
    localStorage.setItem('saviya_lang', state.lang);
    renderMainContent();
  });

  // Header Auth / Admin / Logout
  document.getElementById('header-auth-btn')?.addEventListener('click', () => {
    if (state.isAdmin) {
      state.view = 'admin';
      renderMainContent();
    } else if (!state.studentSession) {
      openAuthModal();
    } else {
      openAccountModal();
    }
  });

  document.getElementById('header-admin-btn')?.addEventListener('click', async () => {
    if (!state.isAdmin) return;
    state.view = 'admin';
    await loadAdminCollections(adminState);
    renderMainContent();
  });

  document.getElementById('header-logout-btn')?.addEventListener('click', async () => {
    await logoutCurrentSession();
    state.isAdmin = false;
    state.studentSession = null;
    if (state.view === 'admin') state.view = 'home';
    renderMainContent();
    showToast(state.lang === 'si' ? 'Account එකෙන් Logout වුණා.' : 'Signed out.');
  });

  // Mobile App Bottom Bar Navigation
  document.getElementById('mob-btn-home')?.addEventListener('click', () => {
    state.activeMobTab = 'home';
    goHome();
  });
  document.getElementById('mob-btn-free')?.addEventListener('click', () => {
    state.activeMobTab = 'free';
    renderShellLabels();
    scrollToHomeSection('free-courses-section');
  });
  document.getElementById('mob-btn-tools')?.addEventListener('click', () => {
    state.activeMobTab = 'tools';
    goTools();
  });
  document.getElementById('mob-btn-account')?.addEventListener('click', () => {
    state.activeMobTab = 'account';
    if (state.isAdmin) {
      state.view = 'admin';
      renderMainContent();
    } else if (!state.studentSession) {
      openAuthModal();
    } else {
      openAccountModal();
    }
  });
}

// -----------------------------------------------------------------------------
// Bootstrap Application
// -----------------------------------------------------------------------------
async function bootstrap() {
  initGlobalShellBindings();
  renderMainContent();

  // Live catalog, branding settings & customer reviews directly from Firestore
  subscribeStorefront({
    onCourses: (list, loading = false) => {
      state.courses = list;
      state.coursesLoading = loading;
      renderMainContent();
    },
    onSettings: (cfg) => {
      state.settings = cfg;
      renderMainContent();
    },
    onReviews: (revList) => {
      state.reviews = revList;
      renderMainContent();
    },
    onError: () => {
      state.coursesLoading = false;
      renderMainContent();
    },
  });

  // Live Firebase Auth listener for Admin persistence
  subscribeAuthState(async (user) => {
    const adminOk = isFirebaseAdminUser(user);
    state.isAdmin = adminOk;
    if (adminOk) {
      await loadAdminCollections(adminState);
    }
    syncCashbookForCurrentUser();
    renderMainContent();
  });

  // Live Firestore student session verification
  state.studentSession = await restoreLiveStudentSession();
  syncCashbookForCurrentUser();
  renderMainContent();
}

async function syncCashbookForCurrentUser() {
  const scopeId = getCashbookScopeKey(state);
  if (!scopeId) {
    toolsUi.cashbookScope = '';
    toolsUi.cashbookEntries = [];
    return;
  }

  if (toolsUi.cashbookScope !== scopeId) {
    toolsUi.cashbookScope = scopeId;
    toolsUi.cashbookEntries = loadCachedCashbook(scopeId);
  }

  const remoteEntries = await fetchCashbookFromFirestore(scopeId);
  if (Array.isArray(remoteEntries)) {
    const remoteIds = new Set(remoteEntries.map((e) => e.id));
    const localPending = (toolsUi.cashbookEntries || []).filter(
      (e) => e.localOnly && !remoteIds.has(e.id)
    );
    const merged = sortCashbookEntries([...remoteEntries, ...localPending]);
    toolsUi.cashbookEntries = merged;
    saveCachedCashbook(scopeId, merged);
    if (state.view === 'tools') {
      renderMainContent();
    }
  }
}

async function handleAddCashbookEntry({ date, type, note, amount }) {
  const scopeId = getCashbookScopeKey(state);
  if (!scopeId) return;

  const newEntry = {
    id: `cb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date: date || getTodayIsoDate(),
    type: type === 'expense' ? 'expense' : 'income',
    note: String(note || '').trim(),
    amount: Number(amount) || 0,
    createdAtMs: Date.now(),
  };

  toolsUi.cashbookNote = '';
  toolsUi.cashbookAmount = '';
  toolsUi.cashbookDate = newEntry.date;
  toolsUi.cashbookEntries = sortCashbookEntries([newEntry, ...(toolsUi.cashbookEntries || [])]);
  saveCachedCashbook(scopeId, toolsUi.cashbookEntries);
  renderMainContent();
  showToast(t(state.lang, 'cashbookSavedToast'));

  const synced = await saveCashbookEntryToFirestore(scopeId, newEntry);
  if (!synced) {
    toolsUi.cashbookEntries = toolsUi.cashbookEntries.map((item) =>
      item.id === newEntry.id ? { ...item, localOnly: true } : item
    );
    saveCachedCashbook(scopeId, toolsUi.cashbookEntries);
  }
}

async function handleDeleteCashbookEntry(entryId) {
  const scopeId = getCashbookScopeKey(state);
  if (!scopeId || !entryId) return;

  toolsUi.cashbookEntries = (toolsUi.cashbookEntries || []).filter((e) => e.id !== entryId);
  saveCachedCashbook(scopeId, toolsUi.cashbookEntries);
  renderMainContent();
  showToast(t(state.lang, 'cashbookDeletedToast'));

  await deleteCashbookEntryFromFirestore(scopeId, entryId);
}

bootstrap();
