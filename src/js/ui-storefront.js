/**
 * Clean, Section-Separated Storefront & Distraction-Free Course Reader
 * Optimized for crisp Sinhala & English readability on mobile and desktop:
 * - Soft #F1F5F9 canvas with unmistakable white surface blocks & breathing space
 * - Airy Sinhala typography (generous line-height, natural spacing, zero pill clutter)
 * - Step-by-step segmented chapter cards in the course reader
 */

import { t } from './i18n.js';
import { escapeHtml, iconSvg, buildWhatsAppLink } from './icons.js';
import { getCourseStatus, resolveCategories } from './store.js';
import { renderLessonContent } from './lesson-renderer.js';

const FALLBACK_COVER = '/src/assets/images/cover_crafts_gifts_1796889163720.jpg';

const CARD_SURFACE =
  'bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)]';

export function isBundlePlan(plan) {
  return plan === 'bundle' || plan === 'all';
}

export function isCourseUnlocked(course, state) {
  const status = getCourseStatus(course);
  if (status === 'coming_soon') return false;
  if (status === 'free' || course.isFree) return true;
  if (state.isAdmin) return true;
  if (!state.studentSession || !state.studentSession.active) return false;
  if (isBundlePlan(state.studentSession.plan)) return true;
  return (
    Array.isArray(state.studentSession.unlockedCourses) &&
    state.studentSession.unlockedCourses.includes(course.id)
  );
}

function hasFullBundleAccess(state) {
  if (state.isAdmin) return true;
  return Boolean(state.studentSession?.active && isBundlePlan(state.studentSession?.plan));
}

function isSinglePlanMember(state) {
  if (state.isAdmin) return false;
  return Boolean(state.studentSession?.active && state.studentSession?.plan === 'single');
}

function getCourseCategoryLabel(course, settings, lang) {
  const categories = resolveCategories(settings);
  const found = categories.find((cat) => cat.id === course.category);
  if (found) {
    return lang === 'si' ? found.nameSi : found.nameEn;
  }
  return lang === 'si' ? course.categorySi || course.category || '' : course.category || '';
}

/**
 * Clean Section Header (sits calmly above each separated section block)
 */
function renderSectionHeader({ title, subtitle, meta = '' }) {
  return `
    <div class="flex items-end justify-between gap-4 px-1">
      <div class="space-y-1.5 max-w-2xl min-w-0">
        <h2 class="text-[19px] sm:text-[24px] font-bold text-slate-900 leading-[1.45] break-words" style="text-wrap: balance;">
          ${escapeHtml(title)}
        </h2>
        ${
          subtitle
            ? `<p class="text-[13.5px] sm:text-[15px] text-slate-600 leading-[1.7] break-words">
                 ${escapeHtml(subtitle)}
               </p>`
            : ''
        }
      </div>
      ${
        meta
          ? `<span class="text-xs font-semibold text-slate-500 tabular-nums shrink-0 whitespace-nowrap pb-0.5">
               ${escapeHtml(meta)}
             </span>`
          : ''
      }
    </div>
  `;
}

/**
 * Plan-Aware Pricing & Package Comparison Section
 */
function renderPricingComparisonSection(state, publishedCount) {
  if (hasFullBundleAccess(state)) return '';

  const { settings, lang, refCode, studentSession } = state;
  const currency = lang === 'si' ? 'රු.' : 'Rs.';
  const countLabel =
    publishedCount > 0
      ? lang === 'si'
        ? `පාඨමාලා ${publishedCount}ම සහ ඉදිරි පාඨමාලා`
        : `All ${publishedCount}+ courses & future updates`
      : t(lang, 'bundlePlanBullet1');

  if (isSinglePlanMember(state)) {
    const waMsgUpgrade = `Hi! I currently have a Single Course plan (0${studentSession.phone}) and want to upgrade to the All-Access Lifetime Bundle (${currency} ${settings.bundlePrice}/-). Please guide me.`;
    return `
      <section id="packages-section" class="space-y-5 sm:space-y-6 pt-8 sm:pt-10 border-t border-slate-300/60 scroll-mt-20">
        <div class="bg-white rounded-2xl border-2 border-[#2EC4B6] shadow-[0_3px_12px_rgba(15,23,42,0.06)] p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-7">
          <div class="space-y-5 max-w-xl">
            <div class="space-y-2.5">
              <div class="text-xs font-bold text-[#0d9488] leading-normal">
                ${escapeHtml(t(lang, 'bundlePlanBadge'))}
              </div>
              <h2 class="text-xl sm:text-2xl font-bold text-slate-900 leading-[1.48]" style="text-wrap: balance;">
                ${escapeHtml(t(lang, 'upgradeBundleTitle'))}
              </h2>
              <p class="text-[14.5px] text-slate-600 leading-[1.85]">
                ${escapeHtml(t(lang, 'upgradeBundleSub'))}
              </p>
            </div>

            <ul class="space-y-3.5 text-[14.5px] text-slate-700 pt-5 border-t border-slate-100 leading-[1.8]">
              <li class="flex items-start gap-3">
                <span class="text-emerald-600 font-bold shrink-0">✓</span>
                <span class="font-semibold text-slate-900">${escapeHtml(countLabel)}</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-emerald-600 font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'bundlePlanBullet2'))}</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-emerald-600 font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'bundlePlanBullet3'))}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-col items-start md:items-end gap-3.5 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
            <div class="flex items-baseline gap-2.5 tabular-nums">
              <span class="text-3xl font-bold text-slate-900">${currency} ${settings.bundlePrice.toLocaleString()}/-</span>
              <span class="text-xs font-medium text-slate-400 line-through">${currency} ${(settings.singlePrice * Math.max(publishedCount, 5)).toLocaleString()}</span>
            </div>
            <a
              href="${buildWhatsAppLink(settings.whatsappNumber, waMsgUpgrade, refCode)}"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              ${iconSvg('whatsapp', 'w-5 h-5')}
              <span>${escapeHtml(t(lang, 'whatsappUpgradeBtn'))}</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  const waMsgSingle = `Hi! I want to activate a Single Course Plan (${currency} ${settings.singlePrice}). Please guide me.`;
  const waMsgBundle = `Hi! I want the All-Access Lifetime Bundle for ${currency} ${settings.bundlePrice} (All courses + FREE Business Tools). Please share payment details.`;

  return `
    <section id="packages-section" class="space-y-5 sm:space-y-6 pt-8 sm:pt-10 border-t border-slate-300/60 scroll-mt-20">
      ${renderSectionHeader({
        title: t(lang, 'packagesSectionTitle'),
        subtitle: t(lang, 'packagesSectionSub'),
      })}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch">
        <!-- Plan 1: Single Course -->
        <div class="${CARD_SURFACE} p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div class="space-y-5">
            <div class="space-y-2">
              <div class="text-xs font-semibold text-slate-500 leading-normal">
                ${lang === 'si' ? 'තනි පාඨමාලාව' : 'Single Course'}
              </div>
              <h3 class="text-lg sm:text-xl font-bold text-slate-900 leading-[1.48]">
                ${escapeHtml(t(lang, 'singlePlanTitle'))}
              </h3>
              <p class="text-[14.5px] text-slate-600 leading-[1.82]">
                ${escapeHtml(t(lang, 'singlePlanDesc'))}
              </p>
            </div>

            <div class="text-3xl font-bold text-slate-900 tabular-nums pt-1">
              ${currency} ${settings.singlePrice.toLocaleString()}/-
            </div>

            <ul class="space-y-3.5 text-[14.5px] text-slate-700 pt-5 border-t border-slate-100 leading-[1.82]">
              <li class="flex items-start gap-3">
                <span class="text-[#0d9488] font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'singlePlanBullet1'))}</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-[#0d9488] font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'singlePlanBullet2'))}</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-[#0d9488] font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'singlePlanBullet3'))}</span>
              </li>
            </ul>
          </div>

          <a
            href="${buildWhatsAppLink(settings.whatsappNumber, waMsgSingle, refCode)}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors"
          >
            ${iconSvg('whatsapp', 'w-4 h-4 text-emerald-600 shrink-0')}
            <span>${escapeHtml(t(lang, 'whatsappOrderBtn'))}</span>
          </a>
        </div>

        <!-- Plan 2: All-Access Lifetime Bundle -->
        <div class="bg-white rounded-2xl border-2 border-[#2EC4B6] shadow-[0_3px_12px_rgba(15,23,42,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div class="space-y-5">
            <div class="space-y-2">
              <div class="text-xs font-bold text-[#0d9488] leading-normal">
                ${escapeHtml(t(lang, 'bundlePlanBadge'))}
              </div>
              <h3 class="text-lg sm:text-xl font-bold text-slate-900 leading-[1.48]">
                ${escapeHtml(t(lang, 'bundlePlanTitle'))}
              </h3>
              <p class="text-[14.5px] text-slate-600 leading-[1.82]">
                ${escapeHtml(t(lang, 'bundlePlanDesc'))}
              </p>
            </div>

            <div class="flex items-baseline gap-2.5 tabular-nums pt-1">
              <span class="text-3xl font-bold text-slate-900">${currency} ${settings.bundlePrice.toLocaleString()}/-</span>
              <span class="text-xs font-medium text-slate-400 line-through">${currency} ${(settings.singlePrice * Math.max(publishedCount, 5)).toLocaleString()}</span>
            </div>

            <ul class="space-y-3.5 text-[14.5px] text-slate-700 pt-5 border-t border-slate-100 leading-[1.82]">
              <li class="flex items-start gap-3">
                <span class="text-emerald-600 font-bold shrink-0">✓</span>
                <span class="font-semibold text-slate-900">${escapeHtml(countLabel)}</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-emerald-600 font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'bundlePlanBullet2'))}</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-emerald-600 font-bold shrink-0">✓</span>
                <span>${escapeHtml(t(lang, 'bundlePlanBullet3'))}</span>
              </li>
            </ul>
          </div>

          <a
            href="${buildWhatsAppLink(settings.whatsappNumber, waMsgBundle, refCode)}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            ${iconSvg('whatsapp', 'w-5 h-5 shrink-0')}
            <span>${escapeHtml(t(lang, 'whatsappOrderBtn'))}</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

/**
 * Clean bottom WhatsApp All-Access Offer Box (used at end of Free lesson reader)
 */
function renderAllAccessOfferBox(settings, lang, publishedCount, refCode) {
  const waMsgBundle = `Hi! I want the All-Access Lifetime Bundle for Rs. ${settings.bundlePrice}! Please share payment details.`;
  const currency = lang === 'si' ? 'රු.' : 'Rs.';
  const countText =
    publishedCount > 0
      ? lang === 'si'
        ? `පාඨමාලා ${publishedCount}ම`
        : `all ${publishedCount} courses`
      : lang === 'si'
        ? 'සියලුම පාඨමාලා'
        : 'all courses';

  const dynamicSub =
    lang === 'si'
      ? `තනි පාඨමාලාවක් ${currency} ${settings.singlePrice.toLocaleString()} වෙනුවට, ජීවිත කාලයටම ${countText} ${currency} ${settings.bundlePrice.toLocaleString()} කට.`
      : `Get lifetime access to ${countText} for ${currency} ${settings.bundlePrice.toLocaleString()} instead of ${currency} ${settings.singlePrice.toLocaleString()} per course.`;

  return `
    <section class="${CARD_SURFACE} p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div class="space-y-2">
        <div class="text-xs font-bold text-[#0d9488] tabular-nums">
          ${currency} ${settings.bundlePrice.toLocaleString()} · ${lang === 'si' ? 'ජීවිත කාලයටම' : 'Lifetime All-Access'}
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 leading-[1.45]" style="text-wrap: balance;">
          ${escapeHtml(t(lang, 'offerBottomTitle'))}
        </h2>
        <p class="text-[14.5px] text-slate-600 leading-[1.8] max-w-xl">
          ${escapeHtml(dynamicSub)}
        </p>
      </div>
      <a
        href="${buildWhatsAppLink(settings.whatsappNumber, waMsgBundle, refCode)}"
        target="_blank"
        rel="noopener noreferrer"
        class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
      >
        ${iconSvg('whatsapp', 'w-4 h-4 shrink-0')}
        <span>${escapeHtml(t(lang, 'whatsappOrderBtn'))}</span>
      </a>
    </section>
  `;
}

/**
 * Clean, Section-Separated Storefront Home View
 */
export function renderStorefront(state) {
  const { courses, reviews = [], settings, lang, searchQuery, refCode } = state;
  const dynamicCategories = resolveCategories(settings);

  const categories = [
    { id: 'ALL', label: t(lang, 'catAll') },
    { id: 'FREE', label: t(lang, 'catFree') },
    ...dynamicCategories.map((cat) => ({
      id: cat.id,
      label: lang === 'si' ? cat.nameSi : cat.nameEn,
    })),
  ];

  const validCatIds = new Set(categories.map((c) => c.id));
  const selectedCategory = validCatIds.has(state.selectedCategory) ? state.selectedCategory : 'ALL';

  const publishedCourses = courses.filter((c) => getCourseStatus(c) !== 'coming_soon');
  const freeCourses = publishedCourses.filter((c) => getCourseStatus(c) === 'free');
  const paidCourses = publishedCourses.filter((c) => getCourseStatus(c) === 'paid');
  const comingSoonCourses = courses.filter((c) => getCourseStatus(c) === 'coming_soon');

  const q = searchQuery.trim().toLowerCase();
  const matchesQuery = (c) => {
    if (!q) return true;
    return (
      String(c.titleSi || '').toLowerCase().includes(q) ||
      String(c.titleEn || '').toLowerCase().includes(q) ||
      String(c.category || '').toLowerCase().includes(q) ||
      String(c.categorySi || '').toLowerCase().includes(q)
    );
  };

  const sourceForCatalog = !q && selectedCategory === 'ALL' ? paidCourses : publishedCourses;
  const filteredCatalog = sourceForCatalog.filter((c) => {
    const status = getCourseStatus(c);
    const matchesCat =
      selectedCategory === 'ALL' ||
      (selectedCategory === 'FREE' && status === 'free') ||
      c.category === selectedCategory;
    return matchesCat && matchesQuery(c);
  });

  const visibleComingSoon =
    selectedCategory === 'ALL' || q ? comingSoonCourses.filter(matchesQuery) : [];

  const heroHighlights =
    lang === 'si'
      ? ['අඩු ප්‍රාග්ධනයෙන් ආරම්භය', 'පියවරෙන් පියවර සරල මගපෙන්වීම', 'ලාභ ගණනය හා අලෙවි ක්‍රම']
      : ['Low startup capital', 'Step-by-step home guides', 'Profit math & selling tips'];

  return `
    <div class="space-y-12 sm:space-y-16">
      <!-- 1. Hero Section (Calm, Spacious, Scannable White Block) -->
      <section class="${CARD_SURFACE} p-6 sm:p-10 space-y-6 sm:space-y-7 min-w-0">
        <div class="space-y-4 max-w-3xl min-w-0">
          <div class="text-xs sm:text-[13.5px] font-semibold text-[#0d9488] leading-normal">
            ${lang === 'si' ? 'ශ්‍රී ලංකාවේ කුඩා ව්‍යාපාර පුහුණු පාඨමාලා' : 'Sri Lankan Small-Business Micro-Courses'}
          </div>
          <h1 class="text-[22px] sm:text-[34px] font-bold text-slate-900 leading-[1.48] break-words" style="text-wrap: balance;">
            ${escapeHtml(t(lang, 'heroTitle'))}
          </h1>
          <p class="text-[14.5px] sm:text-[16px] text-slate-600 leading-[1.88] max-w-2xl break-words">
            ${escapeHtml(t(lang, 'heroSubtitle'))}
          </p>
        </div>

        <!-- Scannable 3-Point Value Strip with generous spacing -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 pt-5 border-t border-slate-100 text-[14px] text-slate-700 font-medium">
          ${heroHighlights
            .map(
              (item) => `
              <div class="flex items-start gap-2.5 leading-[1.7]">
                <span class="text-[#0d9488] font-bold shrink-0">✓</span>
                <span>${escapeHtml(item)}</span>
              </div>`
            )
            .join('')}
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
          <button
            type="button"
            id="btn-hero-free"
            class="w-full sm:w-auto px-6 min-h-[48px] rounded-xl bg-[#0d9488] hover:bg-teal-700 text-white text-sm font-semibold transition-colors text-center whitespace-nowrap"
          >
            ${escapeHtml(t(lang, 'heroPrimaryCta'))}
          </button>
          ${
            hasFullBundleAccess(state)
              ? ''
              : `<button
                  type="button"
                  id="btn-hero-packages"
                  class="w-full sm:w-auto px-6 min-h-[48px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors text-center whitespace-nowrap"
                >
                  ${escapeHtml(isSinglePlanMember(state) ? t(lang, 'heroUpgradeCta') : t(lang, 'heroSecondaryCta'))}
                </button>`
          }
        </div>
      </section>

      <!-- 2. Free Courses Section -->
      ${
        !state.coursesLoading && freeCourses.length > 0 && !q && selectedCategory === 'ALL'
          ? `
          <section id="free-courses-section" class="space-y-5 sm:space-y-6 pt-8 sm:pt-10 border-t border-slate-300/60 scroll-mt-20">
            ${renderSectionHeader({
              title: t(lang, 'freeSectionTitle'),
              subtitle: t(lang, 'freeSectionSub'),
              meta: lang === 'si' ? `පාඨමාලා ${freeCourses.length}` : `${freeCourses.length} free`,
            })}
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              ${freeCourses.map((course) => renderCourseCard(course, state)).join('')}
            </div>
          </section>
        `
          : ''
      }

      <!-- 3. All Courses & Category Catalog Section -->
      <section id="all-courses-section" class="space-y-5 sm:space-y-6 pt-8 sm:pt-10 border-t border-slate-300/60 scroll-mt-20">
        ${renderSectionHeader({
          title: t(lang, 'allCoursesSectionTitle'),
          subtitle: t(lang, 'allCoursesSectionSub'),
          meta:
            publishedCourses.length > 0
              ? lang === 'si'
                ? `පාඨමාලා ${publishedCourses.length}`
                : `${publishedCourses.length} courses`
              : '',
        })}

        <!-- Dedicated Search & Category Filter Card -->
        <div class="${CARD_SURFACE} p-5 sm:p-6 space-y-4 min-w-0">
          <div class="relative w-full">
            <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m21 21-4.3-4.3"/></svg>
            <input
              id="storefront-search-input"
              type="search"
              value="${escapeHtml(searchQuery)}"
              placeholder="${escapeHtml(t(lang, 'searchPlaceholder'))}"
              class="w-full pl-10 pr-4 h-11 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
            />
          </div>

          <div class="flex items-center gap-2.5 overflow-x-auto no-scrollbar pt-0.5 min-w-0">
            ${categories
              .map(
                (cat) => `
                <button
                  data-filter-cat="${cat.id}"
                  class="px-4 h-10 rounded-xl text-[13px] font-semibold leading-normal whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }"
                >
                  ${escapeHtml(cat.label)}
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <!-- Course Cards Grid -->
        ${
          state.coursesLoading
            ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                ${[1, 2, 3, 4, 5, 6]
                  .map(
                    () => `
                  <div class="${CARD_SURFACE} animate-pulse">
                    <div class="aspect-video w-full rounded-t-2xl bg-slate-200/70"></div>
                    <div class="p-6 space-y-3.5">
                      <div class="h-3 bg-slate-100 rounded w-1/3"></div>
                      <div class="h-4 bg-slate-200/80 rounded w-3/4"></div>
                      <div class="h-3 bg-slate-100 rounded w-1/2"></div>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>`
            : publishedCourses.length === 0 && visibleComingSoon.length === 0
              ? `<div class="${CARD_SURFACE} p-10 text-center">
                  <p class="text-[15px] text-slate-600 font-medium leading-[1.85]">
                    ${lang === 'si' ? 'පාඨමාලා ඉක්මනින් මෙහි දිස්වනු ඇත.' : 'Courses will appear here shortly.'}
                  </p>
                </div>`
              : filteredCatalog.length === 0 && visibleComingSoon.length === 0
                ? `<div class="${CARD_SURFACE} p-10 text-center space-y-4">
                    <p class="text-[15px] text-slate-600 font-medium leading-[1.85]">${lang === 'si' ? 'ඔබ සෙවූ පාඨමාලාව හමු නොවීය.' : 'No matching courses found.'}</p>
                    <button data-filter-cat="ALL" class="px-5 h-10 rounded-xl bg-[#0d9488] text-white text-xs font-semibold">
                      ${lang === 'si' ? 'සියලුම පාඨමාලා පෙන්වන්න' : 'Show All Courses'}
                    </button>
                  </div>`
                : filteredCatalog.length > 0
                  ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                      ${filteredCatalog.map((course) => renderCourseCard(course, state)).join('')}
                    </div>`
                  : ''
        }

        <!-- Coming Soon Section -->
        ${
          !state.coursesLoading && visibleComingSoon.length > 0
            ? `<div class="pt-8 space-y-5 border-t border-slate-200/80">
                ${renderSectionHeader({
                  title: t(lang, 'comingSoonSectionTitle'),
                  subtitle: t(lang, 'comingSoonSectionSub'),
                })}
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  ${visibleComingSoon.map((course) => renderComingSoonCard(course, state)).join('')}
                </div>
              </div>`
            : ''
        }
      </section>

      <!-- 4. Plan-Aware Pricing & Package Comparison Section -->
      ${renderPricingComparisonSection(state, publishedCourses.length)}

      <!-- 5. Business Tools Showcase Section -->
      <section id="tools-showcase-section" class="space-y-5 sm:space-y-6 pt-8 sm:pt-10 border-t border-slate-300/60 min-w-0 scroll-mt-20">
        ${renderSectionHeader({
          title: t(lang, 'toolsBannerTitle'),
          subtitle: t(lang, 'toolsBannerSub'),
          meta: hasFullBundleAccess(state)
            ? t(lang, 'badgeUnlocked')
            : `${lang === 'si' ? 'රු.' : 'Rs.'} ${settings.bundlePrice.toLocaleString()} All-Access`,
        })}

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          <!-- Tool Card 1: Simple Daily Cashbook -->
          <div class="${CARD_SURFACE} p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-3">
                <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  ${iconSvg('wallet', 'w-5 h-5')}
                </div>
                <span class="text-xs font-semibold leading-normal tabular-nums ${
                  hasFullBundleAccess(state) ? 'text-emerald-700' : 'text-slate-500'
                }">
                  ${
                    hasFullBundleAccess(state)
                      ? escapeHtml(t(lang, 'badgeUnlocked'))
                      : `All-Access · ${lang === 'si' ? 'රු.' : 'Rs.'} ${settings.bundlePrice.toLocaleString()}`
                  }
                </span>
              </div>
              <h3 class="text-[17px] sm:text-lg font-bold text-slate-900 leading-[1.52] break-words">
                ${escapeHtml(t(lang, 'toolCashbookTitle'))}
              </h3>
              <p class="text-[14.5px] text-slate-600 leading-[1.85] break-words">
                ${escapeHtml(t(lang, 'toolCashbookDesc'))}
              </p>
            </div>
            <button
              type="button"
              data-open-tools-page="cashbook"
              class="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
            >
              <span>${escapeHtml(t(lang, 'toolsBannerCta'))}</span>
              ${iconSvg('arrowRight', 'w-4 h-4')}
            </button>
          </div>

          <!-- Tool Card 2: Profit Calculator -->
          <div class="${CARD_SURFACE} p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-3">
                <div class="w-11 h-11 rounded-xl bg-teal-50 text-[#0d9488] flex items-center justify-center shrink-0">
                  ${iconSvg('calculator', 'w-5 h-5')}
                </div>
                <span class="text-xs font-semibold leading-normal tabular-nums ${
                  hasFullBundleAccess(state) ? 'text-emerald-700' : 'text-slate-500'
                }">
                  ${
                    hasFullBundleAccess(state)
                      ? escapeHtml(t(lang, 'badgeUnlocked'))
                      : `All-Access · ${lang === 'si' ? 'රු.' : 'Rs.'} ${settings.bundlePrice.toLocaleString()}`
                  }
                </span>
              </div>
              <h3 class="text-[17px] sm:text-lg font-bold text-slate-900 leading-[1.52] break-words">
                ${escapeHtml(t(lang, 'toolCalcTitle'))}
              </h3>
              <p class="text-[14.5px] text-slate-600 leading-[1.85] break-words">
                ${escapeHtml(t(lang, 'toolCalcDesc'))}
              </p>
            </div>
            <button
              type="button"
              data-open-tools-page="calculator"
              class="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[48px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors"
            >
              <span>${escapeHtml(t(lang, 'toolsBannerCta'))}</span>
              ${iconSvg('arrowRight', 'w-4 h-4')}
            </button>
          </div>
        </div>

        ${
          hasFullBundleAccess(state)
            ? ''
            : `<div class="${CARD_SURFACE} border-[#2EC4B6]/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                 <p class="text-[14.5px] font-medium text-slate-700 leading-[1.82] break-words">
                   ${escapeHtml(t(lang, 'toolsIncludedNote').replace('{price}', settings.bundlePrice.toLocaleString()))}
                 </p>
                 <a
                   href="${buildWhatsAppLink(
                     settings.whatsappNumber,
                     `Hi! I want the Rs. ${settings.bundlePrice} All-Access bundle with all courses plus the Profit Calculator & Simple Daily Cashbook.`,
                     refCode
                   )}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shrink-0 transition-colors whitespace-nowrap"
                 >
                   ${iconSvg('whatsapp', 'w-4 h-4 shrink-0')}
                   <span>${escapeHtml(t(lang, 'toolsBannerUnlockCta'))}</span>
                 </a>
               </div>`
        }
      </section>

      <!-- 6. Customer Review Screenshots Gallery -->
      ${
        reviews.length > 0
          ? `
          <section id="reviews-section" class="space-y-5 sm:space-y-6 pt-8 sm:pt-10 border-t border-slate-300/60 min-w-0">
            ${renderSectionHeader({
              title: t(lang, 'reviewsSectionTitle'),
              subtitle: t(lang, 'reviewsSectionSub'),
            })}
            <div class="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 pb-2 md:grid md:grid-cols-3 md:overflow-visible min-w-0">
              ${reviews
                .map(
                  (rev) => `
                  <figure class="w-[82vw] max-w-[310px] sm:w-[310px] md:w-auto shrink-0 snap-start ${CARD_SURFACE} flex flex-col">
                    <div class="bg-slate-50 p-2.5 rounded-t-2xl overflow-hidden">
                      <img
                        src="${escapeHtml(rev.imageUrl)}"
                        alt="${escapeHtml(rev.caption || t(lang, 'reviewsSectionTitle'))}"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        class="w-full h-64 object-contain rounded-xl bg-white"
                      />
                    </div>
                    ${
                      rev.caption
                        ? `<figcaption class="px-5 py-4 text-[14px] text-slate-700 font-medium leading-[1.78] border-t border-slate-100 break-words">
                             ${escapeHtml(rev.caption)}
                           </figcaption>`
                        : ''
                    }
                  </figure>`
                )
                .join('')}
            </div>
          </section>
        `
          : ''
      }
    </div>
  `;
}

/**
 * Clean, Unboxed-Metadata 16:9 Course Card
 */
function renderCourseCard(course, state) {
  const { lang, settings } = state;
  const status = getCourseStatus(course);
  const unlocked = isCourseUnlocked(course, state);
  const title = lang === 'si' ? course.titleSi : course.titleEn;
  const cost = lang === 'si' ? course.initialCostSi : course.initialCostEn;
  const income = lang === 'si' ? course.monthlyIncomeSi : course.monthlyIncomeEn;
  const categoryLabel = getCourseCategoryLabel(course, settings, lang);
  const currency = lang === 'si' ? 'රු.' : 'Rs.';

  const statusText =
    status === 'free'
      ? lang === 'si'
        ? 'නොමිලේ'
        : 'Free'
      : unlocked
        ? t(lang, 'badgeUnlocked')
        : `${currency} ${(course.price || settings.singlePrice).toLocaleString()}`;

  const statusColor =
    status === 'free'
      ? 'text-emerald-700'
      : unlocked
        ? 'text-[#0d9488]'
        : 'text-slate-600';

  const actionLabel =
    status === 'free' || unlocked
      ? lang === 'si'
        ? 'පාඩම කියවන්න'
        : 'Read Guide'
      : lang === 'si'
        ? 'විස්තර බලන්න'
        : 'View Details';

  const thumb = course.thumbnail || FALLBACK_COVER;
  const isCompleted =
    Array.isArray(state.completedCourseIds) && state.completedCourseIds.includes(course.id);

  return `
    <article
      data-open-course="${escapeHtml(course.id)}"
      class="group ${CARD_SURFACE} hover:border-slate-300 hover:shadow-md transition-all cursor-pointer flex flex-col"
    >
      <div class="aspect-video w-full rounded-t-2xl bg-slate-100 overflow-hidden">
        <img
          src="${escapeHtml(thumb)}"
          alt="${escapeHtml(title)}"
          referrerPolicy="no-referrer"
          onerror="this.onerror=null;this.src='${FALLBACK_COVER}';"
          class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
          loading="lazy"
        />
      </div>

      <div class="p-5 sm:p-6 pb-6 flex-1 flex flex-col justify-between gap-5">
        <div class="space-y-3">
          <!-- Quiet Unboxed Metadata Line (generous line-height prevents Sinhala pillam clipping) -->
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-[1.6]">
            <span class="font-bold tabular-nums ${statusColor}">${escapeHtml(statusText)}</span>
            ${
              categoryLabel
                ? `<span class="text-slate-300" aria-hidden="true">·</span>
                   <span class="text-slate-500 font-medium">${escapeHtml(categoryLabel)}</span>`
                : ''
            }
          </div>

          <h3 class="text-[16.5px] sm:text-[17px] font-bold text-slate-900 leading-[1.55] group-hover:text-[#0d9488] transition-colors break-words">
            ${escapeHtml(title)}
          </h3>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div class="space-y-1.5 min-w-0">
              <div class="text-[12px] text-slate-500 font-medium leading-[1.5]">${escapeHtml(t(lang, 'initialCostLabel'))}</div>
              <div class="text-[13.5px] sm:text-sm font-bold text-slate-900 tabular-nums leading-[1.5]">${escapeHtml(cost)}</div>
            </div>
            <div class="space-y-1.5 min-w-0">
              <div class="text-[12px] text-slate-500 font-medium leading-[1.5]">${escapeHtml(t(lang, 'monthlyIncomeLabel'))}</div>
              <div class="text-[13.5px] sm:text-sm font-bold text-[#0d9488] tabular-nums leading-[1.5]">${escapeHtml(income)}</div>
            </div>
          </div>

          <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[13px] font-semibold leading-[1.6]">
            <span class="text-slate-700 group-hover:text-[#0d9488] inline-flex items-center gap-1.5 transition-colors">
              <span>${escapeHtml(actionLabel)}</span>
              ${iconSvg('arrowRight', 'w-3.5 h-3.5 shrink-0')}
            </span>
            ${
              isCompleted
                ? `<span class="text-emerald-700 whitespace-nowrap">${escapeHtml(t(lang, 'completedBadge'))}</span>`
                : ''
            }
          </div>
        </div>
      </div>
    </article>
  `;
}

/**
 * Upcoming "Coming Soon" Course Card
 */
function renderComingSoonCard(course, state) {
  const { lang, settings } = state;
  const title = lang === 'si' ? course.titleSi : course.titleEn;
  const altTitle = lang === 'si' ? course.titleEn : course.titleSi;
  const categoryLabel = getCourseCategoryLabel(course, settings, lang);
  const thumb = course.thumbnail || FALLBACK_COVER;

  return `
    <article
      data-open-course="${escapeHtml(course.id)}"
      class="group ${CARD_SURFACE} hover:border-slate-300 transition-all cursor-pointer flex flex-col"
    >
      <div class="aspect-video w-full rounded-t-2xl bg-slate-100 overflow-hidden">
        <img
          src="${escapeHtml(thumb)}"
          alt="${escapeHtml(title)}"
          referrerPolicy="no-referrer"
          onerror="this.onerror=null;this.src='${FALLBACK_COVER}';"
          class="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
          loading="lazy"
        />
      </div>

      <div class="p-5 sm:p-6 pb-6 flex-1 flex flex-col justify-between gap-3">
        <div class="space-y-3">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-[1.6]">
            <span class="font-bold text-amber-700">${escapeHtml(t(lang, 'comingSoonBadge'))}</span>
            ${
              categoryLabel
                ? `<span class="text-slate-300" aria-hidden="true">·</span>
                   <span class="text-slate-500 font-medium">${escapeHtml(categoryLabel)}</span>`
                : ''
            }
          </div>
          <h3 class="text-[16px] font-bold text-slate-900 leading-[1.55] break-words">
            ${escapeHtml(title)}
          </h3>
          <p class="text-xs text-slate-500 leading-[1.7] break-words">${escapeHtml(altTitle)}</p>
        </div>
      </div>
    </article>
  `;
}

/**
 * Clean, Section-Separated Lesson Reader, Locked View & Coming Soon Notice
 */
export function renderCourseDetail(course, state) {
  const { courses, settings, lang, refCode } = state;
  const status = getCourseStatus(course);
  const unlocked = isCourseUnlocked(course, state);
  const title = lang === 'si' ? course.titleSi : course.titleEn;
  const cost = lang === 'si' ? course.initialCostSi : course.initialCostEn;
  const income = lang === 'si' ? course.monthlyIncomeSi : course.monthlyIncomeEn;
  const hooks = lang === 'si' ? course.curiosityHooksSi : course.curiosityHooksEn;
  const fullText = lang === 'si' ? course.fullContentSi : course.fullContentEn;
  const categoryLabel = getCourseCategoryLabel(course, settings, lang);
  const thumb = course.thumbnail || FALLBACK_COVER;
  const currency = lang === 'si' ? 'රු.' : 'Rs.';
  const publishedCount = courses.filter((c) => getCourseStatus(c) !== 'coming_soon').length;
  const isCompleted =
    Array.isArray(state.completedCourseIds) && state.completedCourseIds.includes(course.id);

  const statusMeta =
    status === 'coming_soon'
      ? t(lang, 'comingSoonBadge')
      : status === 'free'
        ? t(lang, 'freeGuideBadge')
        : unlocked
          ? t(lang, 'unlockedGuideBadge')
          : `${currency} ${(course.price || settings.singlePrice).toLocaleString()} / All-Access`;

  const statusMetaColor =
    status === 'coming_soon'
      ? 'text-amber-700'
      : status === 'free'
        ? 'text-emerald-700'
        : unlocked
          ? 'text-[#0d9488]'
          : 'text-slate-600';

  return `
    <div class="space-y-4 sm:space-y-6 max-w-3xl mx-auto">
      <div>
        <button
          id="btn-back-catalog"
          class="inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-xl bg-white border border-slate-200/90 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
        >
          ${iconSvg('arrowLeft', 'w-4 h-4')}
          <span>${escapeHtml(t(lang, 'backToCatalog'))}</span>
        </button>
      </div>

      <!-- Block 1: Course Header & Summary Card -->
      <article class="${CARD_SURFACE} min-w-0">
        <div class="aspect-video w-full rounded-t-2xl bg-slate-100 overflow-hidden">
          <img
            src="${escapeHtml(thumb)}"
            alt="${escapeHtml(title)}"
            referrerPolicy="no-referrer"
            onerror="this.onerror=null;this.src='${FALLBACK_COVER}';"
            class="w-full h-full object-cover"
          />
        </div>

        <div class="p-6 sm:p-8 space-y-5 min-w-0">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-[1.6]">
            <span class="font-bold ${statusMetaColor}">${escapeHtml(statusMeta)}</span>
            ${
              categoryLabel
                ? `<span class="text-slate-300" aria-hidden="true">·</span>
                   <span class="text-slate-500 font-medium">${escapeHtml(categoryLabel)}</span>`
                : ''
            }
          </div>

          <h1 class="text-[21px] sm:text-[28px] font-bold text-slate-900 leading-[1.48] break-words" style="text-wrap: balance;">
            ${escapeHtml(title)}
          </h1>

          ${
            status !== 'coming_soon'
              ? `<div class="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 tabular-nums">
                  <div class="space-y-1.5">
                    <span class="text-xs text-slate-500 block font-medium leading-[1.5]">${escapeHtml(t(lang, 'initialCostLabel'))}</span>
                    <span class="text-[15px] sm:text-base font-bold text-slate-900 leading-[1.5]">${escapeHtml(cost)}</span>
                  </div>
                  <div class="space-y-1.5">
                    <span class="text-xs text-slate-500 block font-medium leading-[1.5]">${escapeHtml(t(lang, 'monthlyIncomeLabel'))}</span>
                    <span class="text-[15px] sm:text-base font-bold text-[#0d9488] leading-[1.5]">${escapeHtml(income)}</span>
                  </div>
                </div>`
              : ''
          }
        </div>
      </article>

      <!-- Block 2+: Segmented Lesson Chapters / Locked Syllabus / Coming Soon -->
      ${
        status === 'coming_soon'
          ? `
            <section class="${CARD_SURFACE} p-6 sm:p-8 text-center space-y-2.5">
              <h2 class="text-lg font-bold text-slate-900 leading-[1.45]">
                ${escapeHtml(t(lang, 'launchingSoonTitle'))}
              </h2>
              <p class="text-[14.5px] text-slate-600 max-w-md mx-auto leading-[1.8]">
                ${escapeHtml(t(lang, 'launchingSoonSub'))}
              </p>
            </section>
          `
          : unlocked
            ? `
              <!-- Segmented, Easy-to-Read Lesson Chapters -->
              <div class="lesson-reader min-w-0 break-words">
                ${renderLessonContent(fullText, lang, { segmented: true })}
              </div>

              <!-- Block 3: Separate Lesson Completion & Certificate Card -->
              <section class="${CARD_SURFACE} p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                ${
                  isCompleted
                    ? `<div class="text-[15px] font-bold text-emerald-700 leading-[1.6]">
                         ${escapeHtml(t(lang, 'completedStatusTitle'))}
                       </div>
                       <div class="flex flex-wrap items-center gap-2.5">
                         <button
                           type="button"
                           id="btn-open-certificate"
                           data-course-id="${escapeHtml(course.id)}"
                           class="px-5 min-h-[46px] rounded-xl bg-[#0d9488] hover:bg-teal-700 text-white text-sm font-semibold transition-colors text-center whitespace-nowrap"
                         >
                           ${escapeHtml(t(lang, 'getCertificateBtn'))}
                         </button>
                         <button
                           type="button"
                           id="btn-mark-completed"
                           data-course-id="${escapeHtml(course.id)}"
                           class="px-4 min-h-[46px] rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold transition-colors whitespace-nowrap"
                         >
                           ${lang === 'si' ? 'ඉවත් කරන්න' : 'Undo'}
                         </button>
                       </div>`
                    : `<div class="text-[14.5px] text-slate-600 font-medium leading-[1.7]">
                         ${lang === 'si' ? 'පාඩම කියවා අවසන් නම් පහත බොත්තම ඔබන්න.' : 'Finished reading this guide?'}
                       </div>
                       <button
                         type="button"
                         id="btn-mark-completed"
                         data-course-id="${escapeHtml(course.id)}"
                         class="w-full sm:w-auto px-5 min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors text-center whitespace-nowrap"
                       >
                         ${escapeHtml(t(lang, 'markCompletedBtn'))}
                       </button>`
                }
              </section>
            `
            : `
              <!-- Separate Card 2: What You Will Learn Inside -->
              <section class="${CARD_SURFACE} p-5 sm:p-7 space-y-4">
                <h2 class="text-[17px] sm:text-lg font-bold text-slate-900 leading-[1.48] pb-3 border-b border-slate-100">
                  ${escapeHtml(t(lang, 'lockedModulesTitle'))}
                </h2>
                <ol class="divide-y divide-slate-100">
                  ${(hooks || [])
                    .map(
                      (hook, idx) => `
                      <li class="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3.5 text-[15px] text-slate-700 leading-[1.8]">
                        <span class="text-xs font-bold text-slate-400 tabular-nums mt-1.5 shrink-0">${String(idx + 1).padStart(2, '0')}.</span>
                        <span>${escapeHtml(hook)}</span>
                      </li>`
                    )
                    .join('')}
                </ol>
              </section>

              <!-- Separate Card 3: Unlock / Pricing Card -->
              <section class="${CARD_SURFACE} p-5 sm:p-7 space-y-5">
                <h3 class="text-[17px] sm:text-lg font-bold text-slate-900 leading-[1.48]">
                  ${escapeHtml(isSinglePlanMember(state) ? t(lang, 'upgradeBundleTitle') : t(lang, 'unlockCardTitle'))}
                </h3>
                ${
                  isSinglePlanMember(state)
                    ? `<div class="pt-3 border-t border-slate-100 flex items-baseline justify-between gap-4 tabular-nums">
                         <div class="text-sm font-semibold text-[#0d9488]">
                           ${lang === 'si' ? 'සියලුම පාඨමාලා සහ මෙවලම් (Lifetime)' : 'All Courses & Tools (Lifetime)'}
                         </div>
                         <div class="text-2xl font-bold text-slate-900 whitespace-nowrap">
                           ${currency} ${settings.bundlePrice.toLocaleString()}/-
                         </div>
                       </div>`
                    : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 tabular-nums">
                         <div class="space-y-1">
                           <div class="text-xs font-medium text-slate-500">
                             ${lang === 'si' ? 'මෙම පාඨමාලාව පමණක්' : 'Single Course'}
                           </div>
                           <div class="text-2xl font-bold text-slate-900">
                             ${currency} ${(course.price || settings.singlePrice).toLocaleString()}/-
                           </div>
                         </div>
                         <div class="space-y-1 sm:pl-4 sm:border-l border-slate-100">
                           <div class="text-xs font-bold text-[#0d9488]">
                             ${lang === 'si' ? 'සියලුම පාඨමාලා (Lifetime)' : 'All Courses (Lifetime)'}
                           </div>
                           <div class="text-2xl font-bold text-slate-900">
                             ${currency} ${settings.bundlePrice.toLocaleString()}/-
                           </div>
                         </div>
                       </div>`
                }
                <a
                  href="${buildWhatsAppLink(
                    settings.whatsappNumber,
                    isSinglePlanMember(state)
                      ? `Hi! I want to upgrade my Single Course plan to the All-Access Lifetime Bundle (${currency} ${settings.bundlePrice}/-) to unlock "${title}" and all remaining courses.`
                      : `Hi! I want to unlock "${title}" (${currency} ${course.price || settings.singlePrice}) or get All Courses (${currency} ${settings.bundlePrice}).`,
                    refCode
                  )}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                >
                  ${iconSvg('whatsapp', 'w-5 h-5 shrink-0')}
                  <span>${escapeHtml(isSinglePlanMember(state) ? t(lang, 'whatsappUpgradeBtn') : t(lang, 'whatsappOrderBtn'))}</span>
                </a>
              </section>
            `
      }

      <!-- All-Access WhatsApp Offer Box neatly at the bottom after a free lesson -->
      ${unlocked && status === 'free' && !hasFullBundleAccess(state) && publishedCount > 0 ? renderAllAccessOfferBox(settings, lang, publishedCount, refCode) : ''}
    </div>
  `;
}
