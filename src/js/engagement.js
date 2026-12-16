/**
 * Engagement Utilities:
 * 1. Lesson Progress Tracker (localStorage)
 * 2. Member-Only Tools Logic (Profit Calculator & Simple Daily Cashbook)
 * 3. HTML5 Canvas Certificate Generator (1200x850 high-res PNG)
 */

const COMPLETED_STORAGE_KEY = 'saviya_completed_courses';
const CERT_NAME_STORAGE_KEY = 'saviya_cert_name';

// -----------------------------------------------------------------------------
// 2. Lesson Progress Tracker (localStorage)
// -----------------------------------------------------------------------------
export function loadCompletedCourseIds() {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveCompletedCourseIds(ids) {
  try {
    localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleCourseCompleted(courseId, currentIds) {
  const exists = currentIds.includes(courseId);
  const next = exists
    ? currentIds.filter((id) => id !== courseId)
    : [...currentIds, courseId];
  saveCompletedCourseIds(next);
  return { completedIds: next, isNowCompleted: !exists };
}

export function getSavedCertificateName() {
  return (localStorage.getItem(CERT_NAME_STORAGE_KEY) || '').trim();
}

export function saveCertificateName(name) {
  try {
    localStorage.setItem(CERT_NAME_STORAGE_KEY, String(name || '').trim());
  } catch {
    // Ignore storage errors
  }
}

// -----------------------------------------------------------------------------
// 3. Member Tools Logic: Profit Calculator & Simple Daily Cashbook
// -----------------------------------------------------------------------------
export function calculateProfitProjection(unitCost, sellingPrice, dailyUnits) {
  const cost = Math.max(0, Number(unitCost) || 0);
  const price = Math.max(0, Number(sellingPrice) || 0);
  const qty = Math.max(0, Math.floor(Number(dailyUnits) || 0));

  const unitProfit = price - cost;
  const dailyProfit = unitProfit * qty;
  const monthlyProfit = dailyProfit * 30;

  return {
    unitProfit,
    dailyProfit,
    monthlyProfit,
    marginPercent: price > 0 ? Math.round((unitProfit / price) * 100) : 0,
  };
}

export function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCashbookScopeKey(state) {
  if (state?.studentSession?.active && state.studentSession.phone) {
    return state.studentSession.phone;
  }
  if (state?.isAdmin) {
    return '777101011';
  }
  return '';
}

export function sortCashbookEntries(entries) {
  return [...(entries || [])].sort((a, b) => {
    const dateDiff = String(b.date || '').localeCompare(String(a.date || ''));
    if (dateDiff !== 0) return dateDiff;
    return (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0);
  });
}

export function loadCachedCashbook(scopeId) {
  if (!scopeId) return [];
  try {
    const raw = localStorage.getItem(`saviya_cashbook_${scopeId}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? sortCashbookEntries(parsed) : [];
  } catch {
    return [];
  }
}

export function saveCachedCashbook(scopeId, entries) {
  if (!scopeId) return;
  try {
    localStorage.setItem(
      `saviya_cashbook_${scopeId}`,
      JSON.stringify(sortCashbookEntries(entries))
    );
  } catch {
    // Ignore localStorage quota errors
  }
}

export function getCashbookMonths(entries) {
  const set = new Set();
  for (const e of entries || []) {
    const ym = String(e.date || '').slice(0, 7);
    if (/^\d{4}-\d{2}$/.test(ym)) set.add(ym);
  }
  return Array.from(set).sort((a, b) => b.localeCompare(a));
}

export function summarizeCashbookEntries(entries, selectedMonth = 'ALL') {
  const filtered = (entries || []).filter((e) => {
    if (!selectedMonth || selectedMonth === 'ALL') return true;
    return String(e.date || '').startsWith(selectedMonth);
  });

  let totalIncome = 0;
  let totalExpense = 0;
  for (const e of filtered) {
    const amt = Math.max(0, Number(e.amount) || 0);
    if (e.type === 'expense') {
      totalExpense += amt;
    } else {
      totalIncome += amt;
    }
  }

  return {
    filteredEntries: sortCashbookEntries(filtered),
    totalIncome,
    totalExpense,
    netProfit: totalIncome - totalExpense,
  };
}

// -----------------------------------------------------------------------------
// 4. HTML5 Canvas Certificate Generator (1200 x 850 PNG)
// -----------------------------------------------------------------------------
export function drawCertificateCanvas(
  canvas,
  { studentName, courseTitleSi, courseTitleEn, dateLabel, lang, siteName, siteLogoUrl }
) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = 1200;
  const height = 850;
  canvas.width = width;
  canvas.height = height;

  const brandEn = (siteName || 'Saviya Academy').trim();

  const renderBody = (logoImg = null) => {
    // Clean crisp paper background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Subtle top & bottom mint wash
    ctx.fillStyle = 'rgba(46, 196, 182, 0.06)';
    ctx.fillRect(0, 0, width, 165);
    ctx.fillRect(0, height - 110, width, 110);

    // Outer slate border & inner mint frame
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, width - 72, height - 72);

    ctx.strokeStyle = '#2EC4B6';
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, width - 104, height - 104);

    // Corner decorative squares
    const corners = [
      [48, 48],
      [width - 64, 48],
      [48, height - 64],
      [width - 64, height - 64],
    ];
    ctx.fillStyle = '#2EC4B6';
    for (const [cx, cy] of corners) {
      ctx.fillRect(cx, cy, 16, 16);
    }

    // Brand Emblem Circle or Custom Logo
    if (logoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(width / 2, 128, 36, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(logoImg, width / 2 - 36, 128 - 36, 72, 72);
      ctx.restore();
    } else {
      ctx.fillStyle = '#2EC4B6';
      ctx.beginPath();
      ctx.arc(width / 2, 128, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px "Noto Sans Sinhala", "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(brandEn.charAt(0).toUpperCase() || 'S', width / 2, 130);
    }

    // Brand Title
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 26px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(brandEn, width / 2, 196);

    // Certificate Title
    ctx.fillStyle = '#2EC4B6';
    ctx.font = '700 18px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(
      lang === 'si' ? 'පාඨමාලා නිම කිරීමේ සහතිකපත්‍රය' : 'CERTIFICATE OF COMPLETION',
      width / 2,
      244
    );

    // Subtle divider
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(320, 274);
    ctx.lineTo(width - 320, 274);
    ctx.stroke();

    // Presented to label
    ctx.fillStyle = '#64748B';
    ctx.font = '500 20px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(
      lang === 'si' ? 'මෙයින් සහතික කරනු ලබන්නේ' : 'THIS IS PROUDLY PRESENTED TO',
      width / 2,
      324
    );

    // Recipient Name
    const displayName = (studentName || '').trim() || (lang === 'si' ? 'ඔබේ නම' : 'Valued Student');
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 50px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(displayName, width / 2, 392, width - 220);

    // Underline under name
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 434);
    ctx.lineTo(width - 260, 434);
    ctx.stroke();

    // Completion description
    ctx.fillStyle = '#475569';
    ctx.font = '500 21px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(
      lang === 'si'
        ? 'පහත සඳහන් ස්වයං රැකියා හා ව්‍යාපාර පුහුණු පාඨමාලාව සාර්ථකව අවසන් කළ බවයි:'
        : 'has successfully completed the small-business training course:',
      width / 2,
      484
    );

    // Course Title Box
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(160, 520, width - 320, 108);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(160, 520, width - 320, 108);

    const mainCourseTitle = lang === 'si' ? courseTitleSi || courseTitleEn : courseTitleEn || courseTitleSi;
    const subCourseTitle = lang === 'si' ? courseTitleEn : courseTitleSi;

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 28px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(mainCourseTitle || '', width / 2, 560, width - 360);

    if (subCourseTitle && subCourseTitle !== mainCourseTitle) {
      ctx.fillStyle = '#64748B';
      ctx.font = '500 18px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
      ctx.fillText(subCourseTitle, width / 2, 598, width - 360);
    }

    // Footer Metadata: Date & Verification Seal
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '600 15px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(lang === 'si' ? 'නිකුත් කළ දිනය' : 'DATE ISSUED', 140, 710);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 20px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(dateLabel, 140, 742);

    // Right signature block
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 20px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(brandEn, width - 140, 710);
    ctx.fillStyle = '#2EC4B6';
    ctx.font = '600 15px "Plus Jakarta Sans", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(
      lang === 'si'
        ? 'ශ්‍රී ලාංකේය ප්‍රායෝගික ව්‍යාපාර පුහුණු පද්ධතිය'
        : 'Practical Small Business Micro-Learning',
      width - 140,
      742
    );
  };

  if (siteLogoUrl) {
    const logoImg = new Image();
    logoImg.crossOrigin = 'anonymous';
    logoImg.onload = () => renderBody(logoImg);
    logoImg.onerror = () => renderBody(null);
    logoImg.src = siteLogoUrl;
  } else {
    renderBody(null);
  }
}
