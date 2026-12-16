/**
 * Dedicated Member Tools Page View + Lightweight Certificate & Account Modals
 */

import { t } from './i18n.js';
import { escapeHtml, iconSvg, buildWhatsAppLink } from './icons.js';
import { getCourseStatus } from './store.js';
import {
  calculateProfitProjection,
  getTodayIsoDate,
  getCashbookMonths,
  summarizeCashbookEntries,
  drawCertificateCanvas,
  getSavedCertificateName,
  saveCertificateName,
} from './engagement.js';

const FALLBACK_COVER = '/src/assets/images/cover_crafts_gifts_1796889163720.jpg';

export function hasAllAccessTools(state) {
  if (state.isAdmin) return true;
  const plan = state.studentSession?.plan;
  return Boolean(state.studentSession?.active && (plan === 'bundle' || plan === 'all'));
}

// -----------------------------------------------------------------------------
// 1. Dedicated Interactive Business Tools Page (state.view === 'tools')
// -----------------------------------------------------------------------------
export function renderToolsPage(state, toolsUi) {
  const { lang, settings, refCode } = state;
  const unlocked = hasAllAccessTools(state);
  const currency = lang === 'si' ? 'රු.' : 'Rs.';
  const bundlePriceText = settings.bundlePrice.toLocaleString();
  const note = t(lang, 'toolsIncludedNote').replace('{price}', bundlePriceText);
  const waMsg = `Hi! I want the Rs. ${settings.bundlePrice} All-Access plan so I can unlock all courses and the Business Tools (Profit Calculator & Simple Daily Cashbook).`;

  const renderLockedOverlay = () => `
    <div class="space-y-6 min-w-0">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <button
          type="button"
          data-locked-tool="cashbook"
          class="text-left bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] hover:border-emerald-400 p-6 sm:p-7 transition-all flex flex-col justify-between gap-5 min-w-0"
        >
          <div class="space-y-3.5 min-w-0">
            <div class="flex items-center justify-between gap-3">
              <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                ${iconSvg('wallet', 'w-5 h-5')}
              </div>
              <span class="text-xs font-semibold text-slate-500 leading-normal tabular-nums">
                All-Access · ${currency} ${bundlePriceText}
              </span>
            </div>
            <h2 class="text-[17px] font-bold text-slate-900 leading-[1.52] break-words">${escapeHtml(t(lang, 'toolCashbookTitle'))}</h2>
            <p class="text-[14.5px] text-slate-600 leading-[1.85] break-words">${escapeHtml(t(lang, 'toolCashbookDesc'))}</p>
          </div>
        </button>

        <button
          type="button"
          data-locked-tool="calculator"
          class="text-left bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] hover:border-[#2EC4B6] p-6 sm:p-7 transition-all flex flex-col justify-between gap-5 min-w-0"
        >
          <div class="space-y-3.5 min-w-0">
            <div class="flex items-center justify-between gap-3">
              <div class="w-11 h-11 rounded-xl bg-teal-50 text-[#0d9488] flex items-center justify-center shrink-0">
                ${iconSvg('calculator', 'w-5 h-5')}
              </div>
              <span class="text-xs font-semibold text-slate-500 leading-normal tabular-nums">
                All-Access · ${currency} ${bundlePriceText}
              </span>
            </div>
            <h2 class="text-[17px] font-bold text-slate-900 leading-[1.52] break-words">${escapeHtml(t(lang, 'toolCalcTitle'))}</h2>
            <p class="text-[14.5px] text-slate-600 leading-[1.85] break-words">${escapeHtml(t(lang, 'toolCalcDesc'))}</p>
          </div>
        </button>
      </div>

      <!-- Upgrade Prompt Card -->
      <div id="tools-upgrade-card" class="bg-white rounded-2xl border-2 border-[#2EC4B6] shadow-[0_3px_12px_rgba(15,23,42,0.06)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 min-w-0">
        <div class="space-y-3 max-w-xl min-w-0">
          <div class="text-xs font-bold text-[#0d9488] leading-normal tabular-nums">
            ${currency} ${bundlePriceText} · ${lang === 'si' ? 'ජීවිත කාලයටම' : 'Lifetime All-Access'}
          </div>
          <h3 class="text-lg sm:text-xl font-bold text-slate-900 leading-[1.5] break-words" style="text-wrap: balance;">
            ${escapeHtml(t(lang, 'toolsUnlockTitle'))}
          </h3>
          <p class="text-[14.5px] text-slate-600 leading-[1.85] break-words">
            ${escapeHtml(note)}
          </p>
        </div>
        <a
          href="${buildWhatsAppLink(settings.whatsappNumber, waMsg, refCode)}"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shrink-0 transition-colors"
        >
          ${iconSvg('whatsapp', 'w-5 h-5 shrink-0')}
          <span>${escapeHtml(t(lang, 'whatsappOrderBtn'))}</span>
        </a>
      </div>
    </div>
  `;

  const renderUnlockedWorkspace = () => {
    const activeTool = toolsUi.activeTool === 'calculator' ? 'calculator' : 'cashbook';
    const res = calculateProfitProjection(toolsUi.calcCost, toolsUi.calcPrice, toolsUi.calcQty);
    const invalidMargin = Number(toolsUi.calcPrice) <= Number(toolsUi.calcCost);

    const entries = Array.isArray(toolsUi.cashbookEntries) ? toolsUi.cashbookEntries : [];
    const months = getCashbookMonths(entries);
    const selectedMonth =
      toolsUi.cashbookMonth && (toolsUi.cashbookMonth === 'ALL' || months.includes(toolsUi.cashbookMonth))
        ? toolsUi.cashbookMonth
        : 'ALL';
    const summary = summarizeCashbookEntries(entries, selectedMonth);
    const cbDate = toolsUi.cashbookDate || getTodayIsoDate();
    const cbType = toolsUi.cashbookType === 'expense' ? 'expense' : 'income';

    return `
      <div class="space-y-6 min-w-0">
        <!-- Responsive Tool Switcher -->
        <div class="grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-xl bg-white border border-slate-200/95 shadow-[0_2px_6px_rgba(15,23,42,0.04)] gap-1">
          <button
            type="button"
            data-switch-tool="cashbook"
            class="px-3 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors text-center leading-[1.5] ${
              activeTool === 'cashbook'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }"
          >
            ${escapeHtml(t(lang, 'toolCashbookTitle'))}
          </button>
          <button
            type="button"
            data-switch-tool="calculator"
            class="px-3 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors text-center leading-[1.5] ${
              activeTool === 'calculator'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }"
          >
            ${escapeHtml(t(lang, 'toolCalcTitle'))}
          </button>
        </div>

        ${
          activeTool === 'cashbook'
            ? `
            <div class="space-y-6 min-w-0">
              <!-- Live Summary Cards at Top -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
                <div class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-5 min-w-0">
                  <div class="text-xs font-semibold text-slate-500 leading-normal">${escapeHtml(t(lang, 'cashbookTotalIncome'))}</div>
                  <div class="text-xl sm:text-2xl font-bold text-emerald-600 leading-normal py-0.5 mt-1 truncate">
                    ${currency} ${summary.totalIncome.toLocaleString()}
                  </div>
                </div>
                <div class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-5 min-w-0">
                  <div class="text-xs font-semibold text-slate-500 leading-normal">${escapeHtml(t(lang, 'cashbookTotalExpense'))}</div>
                  <div class="text-xl sm:text-2xl font-bold text-rose-600 leading-normal py-0.5 mt-1 truncate">
                    ${currency} ${summary.totalExpense.toLocaleString()}
                  </div>
                </div>
                <div class="bg-white rounded-2xl border-2 border-[#2EC4B6] shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-5 min-w-0">
                  <div class="text-xs font-bold text-[#0d9488] leading-normal">${escapeHtml(t(lang, 'cashbookNetProfit'))}</div>
                  <div class="text-xl sm:text-2xl font-bold leading-normal py-0.5 mt-1 truncate ${
                    summary.netProfit >= 0 ? 'text-slate-900' : 'text-rose-600'
                  }">
                    ${summary.netProfit < 0 ? '- ' : ''}${currency} ${Math.abs(summary.netProfit).toLocaleString()}
                  </div>
                </div>
              </div>

              <!-- Clean Cashbook Entry Form -->
              <form id="cashbook-entry-form" class="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 space-y-4 min-w-0">
                <div>
                  <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${escapeHtml(t(lang, 'toolCashbookTitle'))}</h2>
                  <p class="text-xs sm:text-sm text-slate-500 mt-0.5">${escapeHtml(t(lang, 'toolCashbookDesc'))}</p>
                </div>

                <!-- Type Toggle (Income Green vs Expense Red) -->
                <div class="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    data-cb-type="income"
                    class="py-3 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-colors text-center ${
                      cbType === 'income'
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50'
                    }"
                  >
                    + ${escapeHtml(t(lang, 'cashbookTypeIncome'))}
                  </button>
                  <button
                    type="button"
                    data-cb-type="expense"
                    class="py-3 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-colors text-center ${
                      cbType === 'expense'
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-rose-50'
                    }"
                  >
                    - ${escapeHtml(t(lang, 'cashbookTypeExpense'))}
                  </button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 min-w-0">
                  <div class="min-w-0">
                    <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="cb-date-input">
                      ${escapeHtml(t(lang, 'cashbookDateLabel'))}
                    </label>
                    <input
                      id="cb-date-input"
                      type="date"
                      required
                      value="${escapeHtml(cbDate)}"
                      class="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tabular-nums bg-white focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                    />
                  </div>
                  <div class="min-w-0">
                    <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="cb-note-input">
                      ${escapeHtml(t(lang, 'cashbookNoteLabel'))}
                    </label>
                    <input
                      id="cb-note-input"
                      type="text"
                      required
                      maxlength="160"
                      value="${escapeHtml(toolsUi.cashbookNote || '')}"
                      placeholder="${escapeHtml(t(lang, 'cashbookNotePlaceholder'))}"
                      class="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                    />
                  </div>
                  <div class="min-w-0">
                    <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="cb-amount-input">
                      ${escapeHtml(t(lang, 'cashbookAmountLabel'))}
                    </label>
                    <input
                      id="cb-amount-input"
                      type="number"
                      min="1"
                      step="any"
                      required
                      value="${escapeHtml(toolsUi.cashbookAmount || '')}"
                      placeholder="1500"
                      class="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                >
                  ${iconSvg('plus', 'w-4 h-4')}
                  <span>${escapeHtml(t(lang, 'cashbookAddBtn'))}</span>
                </button>
              </form>

              <!-- Scrollable Transaction History & Month Filter -->
              <div class="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 space-y-4 min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 class="text-base font-extrabold text-slate-900">
                    ${escapeHtml(t(lang, 'cashbookHistoryTitle'))} (${summary.filteredEntries.length})
                  </h3>
                  <div class="flex items-center gap-2 min-w-0">
                    <label class="text-xs font-semibold text-slate-500 shrink-0" for="cb-month-filter">
                      ${escapeHtml(t(lang, 'cashbookFilterMonth'))}:
                    </label>
                    <select
                      id="cb-month-filter"
                      class="min-w-0 flex-1 sm:flex-initial px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                    >
                      <option value="ALL" ${selectedMonth === 'ALL' ? 'selected' : ''}>
                        ${escapeHtml(t(lang, 'cashbookAllMonths'))}
                      </option>
                      ${months
                        .map(
                          (ym) =>
                            `<option value="${escapeHtml(ym)}" ${selectedMonth === ym ? 'selected' : ''}>${escapeHtml(ym)}</option>`
                        )
                        .join('')}
                    </select>
                  </div>
                </div>

                ${
                  summary.filteredEntries.length === 0
                    ? `<div class="rounded-xl bg-[#F8FAFC] border border-slate-100 p-6 text-center text-xs sm:text-sm text-slate-500">
                         ${escapeHtml(t(lang, 'cashbookEmpty'))}
                       </div>`
                    : `<div class="max-h-[420px] overflow-y-auto divide-y divide-slate-100 pr-0.5">
                         ${summary.filteredEntries
                           .map((entry) => {
                             const isIncome = entry.type !== 'expense';
                             return `
                               <div class="py-3 flex items-center justify-between gap-3 min-w-0">
                                 <div class="flex items-start gap-2.5 min-w-0 flex-1">
                                   <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${
                                     isIncome
                                       ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                                       : 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                   }">
                                     ${isIncome ? '+' : '-'}
                                   </span>
                                   <div class="min-w-0 flex-1">
                                     <div class="text-sm font-bold text-slate-900 break-words">${escapeHtml(entry.note)}</div>
                                     <div class="text-[11px] text-slate-400 tabular-nums mt-0.5">${escapeHtml(entry.date)}</div>
                                   </div>
                                 </div>
                                 <div class="flex items-center gap-2 shrink-0">
                                   <span class="text-xs sm:text-sm font-extrabold tabular-nums whitespace-nowrap ${
                                     isIncome ? 'text-emerald-600' : 'text-rose-600'
                                   }">
                                     ${isIncome ? '+' : '-'} ${currency} ${Number(entry.amount || 0).toLocaleString()}
                                   </span>
                                   <button
                                     type="button"
                                     data-delete-cashbook="${escapeHtml(entry.id)}"
                                     aria-label="Delete"
                                     class="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                   >
                                     ${iconSvg('trash', 'w-4 h-4')}
                                   </button>
                                 </div>
                               </div>`;
                           })
                           .join('')}
                       </div>`
                }
              </div>
            </div>
          `
            : `
            <div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 space-y-6 min-w-0">
              <div>
                <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${escapeHtml(t(lang, 'toolCalcTitle'))}</h2>
                <p class="text-xs sm:text-sm text-slate-500 mt-1">${escapeHtml(t(lang, 'toolCalcDesc'))}</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-0">
                <div class="min-w-0">
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="calc-cost-input">
                    ${escapeHtml(t(lang, 'calcCostLabel'))}
                  </label>
                  <input
                    id="calc-cost-input"
                    type="number"
                    min="0"
                    value="${escapeHtml(toolsUi.calcCost)}"
                    class="w-full min-w-0 px-4 py-3 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                  />
                </div>
                <div class="min-w-0">
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="calc-price-input">
                    ${escapeHtml(t(lang, 'calcPriceLabel'))}
                  </label>
                  <input
                    id="calc-price-input"
                    type="number"
                    min="0"
                    value="${escapeHtml(toolsUi.calcPrice)}"
                    class="w-full min-w-0 px-4 py-3 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                  />
                </div>
                <div class="min-w-0">
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="calc-qty-input">
                    ${escapeHtml(t(lang, 'calcQtyLabel'))}
                  </label>
                  <input
                    id="calc-qty-input"
                    type="number"
                    min="1"
                    value="${escapeHtml(toolsUi.calcQty)}"
                    class="w-full min-w-0 px-4 py-3 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                  />
                </div>
              </div>

              <div id="calc-results-box" class="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5">
                ${renderCalculatorResultsInner(res, invalidMargin, lang)}
              </div>
            </div>
          `
        }
      </div>
    `;
  };

  return `
    <div class="space-y-5 sm:space-y-6 max-w-4xl mx-auto min-w-0">
      <div>
        <button
          id="btn-back-catalog"
          class="inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-xl bg-white border border-slate-200/90 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
        >
          ${iconSvg('arrowLeft', 'w-4 h-4')}
          <span>${escapeHtml(t(lang, 'toolsBackBtn'))}</span>
        </button>
      </div>

      <div class="space-y-1.5 px-1 min-w-0">
        <h1 class="text-[22px] sm:text-3xl font-bold text-slate-900 leading-[1.45] break-words">
          ${escapeHtml(t(lang, 'toolsModalTitle'))}
        </h1>
        <p class="text-[14.5px] sm:text-base text-slate-600 leading-[1.75] break-words">
          ${escapeHtml(t(lang, 'toolsModalSub'))}
        </p>
      </div>

      ${unlocked ? renderUnlockedWorkspace() : renderLockedOverlay()}
    </div>
  `;
}

export function bindToolsPageEvents(container, state, toolsUi, callbacks) {
  container.querySelectorAll('[data-locked-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelector('#tools-upgrade-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  container.querySelectorAll('[data-switch-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toolsUi.activeTool = btn.getAttribute('data-switch-tool');
      callbacks.rerender();
    });
  });

  // Cashbook type toggle (Income vs Expense)
  container.querySelectorAll('[data-cb-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toolsUi.cashbookType = btn.getAttribute('data-cb-type') === 'expense' ? 'expense' : 'income';
      callbacks.rerender();
    });
  });

  // Cashbook input draft sync
  container.querySelector('#cb-date-input')?.addEventListener('input', (e) => {
    toolsUi.cashbookDate = e.target.value;
  });
  container.querySelector('#cb-note-input')?.addEventListener('input', (e) => {
    toolsUi.cashbookNote = e.target.value;
  });
  container.querySelector('#cb-amount-input')?.addEventListener('input', (e) => {
    toolsUi.cashbookAmount = e.target.value;
  });

  // Cashbook Add Entry
  container.querySelector('#cashbook-entry-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dateVal = (container.querySelector('#cb-date-input')?.value || getTodayIsoDate()).trim();
    const noteVal = (container.querySelector('#cb-note-input')?.value || '').trim();
    const amountVal = Number(container.querySelector('#cb-amount-input')?.value || 0);

    if (!noteVal || !Number.isFinite(amountVal) || amountVal <= 0) {
      if (callbacks.notify) callbacks.notify(t(state.lang, 'cashbookValidationErr'), true);
      return;
    }

    await callbacks.onAddCashbookEntry({
      date: dateVal,
      type: toolsUi.cashbookType === 'expense' ? 'expense' : 'income',
      note: noteVal,
      amount: amountVal,
    });
  });

  // Cashbook Month Filter
  container.querySelector('#cb-month-filter')?.addEventListener('change', (e) => {
    toolsUi.cashbookMonth = e.target.value || 'ALL';
    callbacks.rerender();
  });

  // Cashbook Delete Entry
  container.querySelectorAll('[data-delete-cashbook]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const entryId = btn.getAttribute('data-delete-cashbook');
      if (entryId) {
        await callbacks.onDeleteCashbookEntry(entryId);
      }
    });
  });

  // Profit Calculator live sync
  const costInput = container.querySelector('#calc-cost-input');
  const priceInput = container.querySelector('#calc-price-input');
  const qtyInput = container.querySelector('#calc-qty-input');
  const resultsBox = container.querySelector('#calc-results-box');
  if (costInput && priceInput && qtyInput && resultsBox) {
    const syncCalc = () => {
      toolsUi.calcCost = costInput.value;
      toolsUi.calcPrice = priceInput.value;
      toolsUi.calcQty = qtyInput.value;
      const res = calculateProfitProjection(toolsUi.calcCost, toolsUi.calcPrice, toolsUi.calcQty);
      const invalidMargin = Number(toolsUi.calcPrice) <= Number(toolsUi.calcCost);
      resultsBox.innerHTML = renderCalculatorResultsInner(res, invalidMargin, state.lang);
    };
    costInput.addEventListener('input', syncCalc);
    priceInput.addEventListener('input', syncCalc);
    qtyInput.addEventListener('input', syncCalc);
  }
}

function renderCalculatorResultsInner(res, invalidMargin, lang) {
  const currency = lang === 'si' ? 'රු.' : 'Rs.';
  if (invalidMargin) {
    return `<p class="text-xs sm:text-sm font-semibold text-rose-600">${escapeHtml(t(lang, 'calcMarginWarning'))}</p>`;
  }
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 tabular-nums">
      <div class="bg-white rounded-xl border border-slate-200/80 p-4">
        <div class="text-xs text-slate-500 font-medium">${escapeHtml(t(lang, 'calcDailyProfitLabel'))}</div>
        <div class="text-2xl font-extrabold text-slate-900 mt-1">${currency} ${res.dailyProfit.toLocaleString()}</div>
      </div>
      <div class="bg-white rounded-xl border-2 border-[#2EC4B6] p-4">
        <div class="text-xs text-[#2EC4B6] font-bold">${escapeHtml(t(lang, 'calcMonthlyProfitLabel'))}</div>
        <div class="text-2xl font-extrabold text-slate-900 mt-1">${currency} ${res.monthlyProfit.toLocaleString()}</div>
      </div>
    </div>
  `;
}

// -----------------------------------------------------------------------------
// 2. Instant PNG Digital Certificate Modal (HTML5 Canvas with Dynamic Branding)
// -----------------------------------------------------------------------------
export function renderCertificateModal(root, course, state, callbacks) {
  if (!root || !course) return;
  const { lang, studentSession, settings, refCode } = state;
  const canDownloadCertificate = hasAllAccessTools(state);
  const currency = lang === 'si' ? 'රු.' : 'Rs.';
  const courseTitle = lang === 'si' ? course.titleSi : course.titleEn;

  if (!canDownloadCertificate) {
    const waMsg =
      lang === 'si'
        ? `හලෝ! මම "${courseTitle}" පාඨමාලාව සම්පූර්ණ කළා. නිල සහතිකය සහ සියලුම පාඨමාලා ලබාගැනීමට All-Access පැකේජය (${currency} ${settings.bundlePrice}/-) සක්‍රීය කරගැනීමට අවශ්‍යයි.`
        : `Hi! I completed "${courseTitle}" and want to get the All-Access Lifetime Package (${currency} ${settings.bundlePrice}/-) to unlock all courses and my official certificate.`;

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto" id="cert-backdrop">
        <div class="bg-white rounded-2xl w-full max-w-lg p-5 sm:p-7 shadow-xl space-y-5 relative my-auto max-h-[92vh] overflow-y-auto min-w-0">
          <button id="btn-close-cert" class="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100" aria-label="Close">
            ${iconSvg('close', 'w-5 h-5')}
          </button>

          <div class="space-y-2.5 pr-8">
            <div class="text-xs font-bold text-amber-700">
              ${escapeHtml(t(lang, 'certLockedBadge'))}
            </div>
            <h2 class="text-xl font-bold text-slate-900 leading-[1.48] break-words" style="text-wrap: balance;">
              ${escapeHtml(t(lang, 'certLockedTitle'))}
            </h2>
            <p class="text-[14px] text-slate-600 leading-[1.8] break-words">
              ${escapeHtml(t(lang, 'certLockedDesc'))}
            </p>
          </div>

          <div class="pt-4 border-t border-slate-100 space-y-1.5">
            <div class="text-[15px] font-bold text-slate-900 leading-[1.5] break-words">
              ${escapeHtml(courseTitle)}
            </div>
            <div class="text-xs font-bold text-[#0d9488] tabular-nums">
              All-Access Lifetime Package · ${currency} ${settings.bundlePrice.toLocaleString()}/-
            </div>
          </div>

          <ul class="space-y-2.5 text-[14px] text-slate-700 pt-3 border-t border-slate-100 leading-[1.75]">
            <li class="flex items-start gap-2.5">
              <span class="text-emerald-600 font-bold shrink-0">✓</span>
              <span>${escapeHtml(t(lang, 'certLockedBullet1'))}</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="text-emerald-600 font-bold shrink-0">✓</span>
              <span>${escapeHtml(t(lang, 'certLockedBullet2'))}</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="text-emerald-600 font-bold shrink-0">✓</span>
              <span>${escapeHtml(t(lang, 'certLockedBullet3'))}</span>
            </li>
          </ul>

          <a
            href="${buildWhatsAppLink(settings.whatsappNumber, waMsg, refCode)}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors text-center"
          >
            ${iconSvg('whatsapp', 'w-5 h-5 shrink-0')}
            <span>${escapeHtml(t(lang, 'certLockedCta'))}</span>
          </a>
        </div>
      </div>
    `;

    root.querySelector('#btn-close-cert')?.addEventListener('click', callbacks.onClose);
    root.querySelector('#cert-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'cert-backdrop') callbacks.onClose();
    });
    return;
  }

  const savedName = getSavedCertificateName() || studentSession?.name || '';
  const dateLabel = new Date().toLocaleDateString(lang === 'si' ? 'en-GB' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const siteName =
    lang === 'si'
      ? settings.siteNameSi || settings.siteNameEn || t(lang, 'brandName')
      : settings.siteNameEn || settings.siteNameSi || t(lang, 'brandName');

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto" id="cert-backdrop">
      <div class="bg-white rounded-2xl w-full max-w-2xl p-4 sm:p-7 shadow-xl space-y-4 sm:space-y-5 relative my-auto max-h-[92vh] overflow-y-auto min-w-0">
        <button id="btn-close-cert" class="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100" aria-label="Close">
          ${iconSvg('close', 'w-5 h-5')}
        </button>

        <div>
          <h2 class="text-xl font-extrabold text-slate-900">${escapeHtml(t(lang, 'certModalTitle'))}</h2>
          <p class="text-xs sm:text-sm text-slate-500 mt-1">${escapeHtml(t(lang, 'certModalSub'))}</p>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="cert-name-input">
            ${escapeHtml(t(lang, 'certNameLabel'))}
          </label>
          <input
            id="cert-name-input"
            type="text"
            value="${escapeHtml(savedName)}"
            placeholder="${escapeHtml(t(lang, 'certNamePlaceholder'))}"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
          />
        </div>

        <div class="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2 overflow-hidden">
          <canvas id="certificate-canvas" class="w-full h-auto rounded-lg block"></canvas>
        </div>

        <button
          id="btn-download-cert"
          type="button"
          class="w-full py-3.5 rounded-xl bg-[#2EC4B6] hover:bg-teal-600 text-white text-sm font-bold transition-colors"
        >
          ${escapeHtml(t(lang, 'certDownloadBtn'))}
        </button>
      </div>
    </div>
  `;

  const canvas = root.querySelector('#certificate-canvas');
  const nameInput = root.querySelector('#cert-name-input');

  const redraw = () => {
    drawCertificateCanvas(canvas, {
      studentName: nameInput.value,
      courseTitleSi: course.titleSi,
      courseTitleEn: course.titleEn,
      dateLabel,
      lang,
      siteName,
      siteLogoUrl: settings.siteLogoUrl || '',
    });
  };

  redraw();
  if (document.fonts?.ready) {
    document.fonts.ready.then(redraw);
  }
  nameInput.focus();

  nameInput.addEventListener('input', () => {
    saveCertificateName(nameInput.value);
    redraw();
  });

  root.querySelector('#btn-download-cert')?.addEventListener('click', () => {
    saveCertificateName(nameInput.value);
    redraw();
    const safeCourse = String(course.titleEn || course.id || 'course')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const link = document.createElement('a');
    link.download = `Certificate-${safeCourse}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    callbacks.onDownloaded();
  });

  root.querySelector('#btn-close-cert')?.addEventListener('click', callbacks.onClose);
  root.querySelector('#cert-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'cert-backdrop') callbacks.onClose();
  });
}

// -----------------------------------------------------------------------------
// 3. Lightweight Student Account Modal (with direct Tools shortcut & Sign Out)
// -----------------------------------------------------------------------------
export function renderAccountModal(root, state, callbacks) {
  if (!root || !state.studentSession) return;
  const { lang, studentSession, completedCourseIds, courses } = state;
  const publishedCount = courses.filter((c) => getCourseStatus(c) !== 'coming_soon').length;
  const isBundleMember = studentSession.plan === 'bundle' || studentSession.plan === 'all';
  const planText = isBundleMember
    ? lang === 'si'
      ? 'All-Access සියලුම පාඨමාලා'
      : 'All-Access Lifetime Plan'
    : lang === 'si'
      ? 'තනි පාඨමාලා පැකේජය'
      : 'Single Course Plan';

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto" id="account-backdrop">
      <div class="bg-white rounded-2xl w-full max-w-md p-5 sm:p-6 shadow-xl space-y-5 relative my-auto max-h-[92vh] overflow-y-auto min-w-0">
        <button id="btn-close-account" class="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100" aria-label="Close">
          ${iconSvg('close', 'w-5 h-5')}
        </button>

        <div class="space-y-1.5 pr-8">
          <h2 class="text-xl font-bold text-slate-900 leading-[1.45]">${escapeHtml(t(lang, 'accountBtn'))}</h2>
          <div class="flex flex-wrap items-center gap-2 text-sm tabular-nums">
            <span class="font-bold text-[#0d9488]">0${escapeHtml(studentSession.phone)}</span>
            ${
              isBundleMember
                ? `<span class="text-slate-300" aria-hidden="true">·</span>
                   <span class="text-xs font-semibold text-emerald-700 whitespace-nowrap">
                     ${escapeHtml(t(lang, 'allAccessActiveBadge'))}
                   </span>`
                : ''
            }
          </div>
        </div>

        <div class="divide-y divide-slate-100 border-y border-slate-100 text-sm">
          <div class="py-3 flex items-center justify-between gap-2">
            <span class="text-slate-500">${lang === 'si' ? 'පැකේජය' : 'Plan'}</span>
            <span class="font-semibold text-slate-900">${escapeHtml(planText)}</span>
          </div>
          <div class="py-3 flex items-center justify-between tabular-nums">
            <span class="text-slate-500">${lang === 'si' ? 'අවසන් කළ පාඨමාලා' : 'Completed Courses'}</span>
            <span class="font-bold text-emerald-700">${completedCourseIds.length}${publishedCount > 0 ? ` / ${publishedCount}` : ''}</span>
          </div>
        </div>

        <div class="space-y-2.5">
          <button
            id="btn-account-open-tools"
            type="button"
            class="w-full min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
          >
            ${escapeHtml(t(lang, 'toolsModalTitle'))}
          </button>
          <button
            id="btn-account-logout"
            type="button"
            class="w-full min-h-[44px] rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors"
          >
            ${escapeHtml(t(lang, 'logoutBtn'))}
          </button>
        </div>
      </div>
    </div>
  `;

  root.querySelector('#btn-close-account')?.addEventListener('click', callbacks.onClose);
  root.querySelector('#account-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'account-backdrop') callbacks.onClose();
  });
  root.querySelector('#btn-account-open-tools')?.addEventListener('click', callbacks.onOpenTools);
  root.querySelector('#btn-account-logout')?.addEventListener('click', callbacks.onLogout);
}
