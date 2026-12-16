/**
 * Comprehensive Admin & Employee Dashboard
 * Features clean #F8FAFC / #FFFFFF aesthetic, Student Access Manager,
 * and Full Course CRUD with 16:9 Cover Image Upload (client-side canvas compression) & URL support.
 */

import { escapeHtml, iconSvg } from './icons.js';
import { t } from './i18n.js';
import { normalizeSriLankanPhone } from './auth.js';
import {
  fetchAllUsers,
  upsertStudentAccess,
  toggleUserActive,
  resetUserDeviceLock,
  saveCourse,
  removeCourse,
  updateSiteSettings,
  fetchAllReviews,
  addReview,
  deleteReview,
  fetchAllEmployees,
  addEmployee,
  deleteEmployee,
  seedInitialCoursesIfEmpty,
  getCourseStatus,
  resolveCategories,
  updateCourseCategories,
} from './store.js';
import { renderLessonContent } from './lesson-renderer.js';

const DEFAULT_COVER = '/src/assets/images/cover_crafts_gifts_1796889163720.jpg';

/**
 * Compresses any uploaded image file client-side to a 16:9 (640x360) JPEG Data URL
 * guaranteed to fit comfortably within Firestore field size limits.
 */
function compressImageTo16x9DataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const targetW = 640;
        const targetH = 360;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing unavailable.'));
          return;
        }

        // Center-crop source image to exact 16:9 aspect ratio
        const srcRatio = img.width / img.height;
        const targetRatio = targetW / targetH;
        let sx = 0;
        let sy = 0;
        let sw = img.width;
        let sh = img.height;

        if (srcRatio > targetRatio) {
          sw = img.height * targetRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / targetRatio;
          sy = (img.height - sh) / 2;
        }

        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

        let quality = 0.78;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 130000 && quality > 0.35) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses an uploaded Site Logo to a crisp square Data URL under ~110KB.
 */
function compressLogoDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read logo file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid logo image file.'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing unavailable.'));
          return;
        }
        const scale = Math.min(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = (size - drawW) / 2;
        const dy = (size - drawH) / 2;
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, dx, dy, drawW, drawH);

        let dataUrl = canvas.toDataURL('image/png');
        if (dataUrl.length > 110000) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, dx, dy, drawW, drawH);
          dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses an uploaded Website Favicon to a crisp 64x64 PNG Data URL.
 */
function compressFaviconDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read favicon file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid favicon image file.'));
      img.onload = () => {
        const size = 64;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing unavailable.'));
          return;
        }
        const scale = Math.min(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = (size - drawW) / 2;
        const dy = (size - drawH) / 2;
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, dx, dy, drawW, drawH);

        const dataUrl = canvas.toDataURL('image/png');
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses WhatsApp/Facebook review screenshots while preserving natural aspect ratio.
 */
function compressReviewScreenshotDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read review screenshot.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxW = 720;
        const maxH = 960;
        const scale = Math.min(1, maxW / img.width, maxH / img.height);
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing unavailable.'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        let quality = 0.8;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 190000 && quality > 0.35) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function renderAdminDashboard(adminState, appState) {
  const {
    activeTab = 'overview',
    users = [],
    employees = [],
    userSearch = '',
    editingCourseId = null,
    confirmDeleteCourseId = null,
    loading = false,
  } = adminState;
  const { courses, reviews = [], settings, lang } = appState;

  const tabs = [
    { id: 'overview', label: t(lang, 'adminOverview'), icon: 'chart' },
    { id: 'users', label: t(lang, 'adminUsers'), icon: 'users' },
    { id: 'courses', label: t(lang, 'adminCourses'), icon: 'book' },
    { id: 'reviews', label: t(lang, 'adminReviews'), icon: 'sparkles' },
    { id: 'employees', label: t(lang, 'adminEmployees'), icon: 'shield' },
    { id: 'settings', label: t(lang, 'adminSettings'), icon: 'settings' },
  ];

  const totalRevenue = users.reduce((sum, u) => sum + (Number(u.amountPaid) || 0), 0);
  const bundleUsers = users.filter((u) => u.plan === 'bundle' || u.plan === 'all').length;
  const singleUsers = users.filter((u) => u.plan === 'single').length;
  const activeUsers = users.filter((u) => u.active).length;

  return `
    <div class="space-y-6 min-w-0">
      <!-- Top Admin Header + Tab Switcher -->
      <div class="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 min-w-0">
        <div class="min-w-0">
          <h1 class="text-lg sm:text-xl font-extrabold text-slate-900 break-words">
            ${lang === 'si' ? 'පරිපාලක සහ කාර්ය මණ්ඩල පුවරුව' : 'Admin & Operations Console'}
          </h1>
          <p class="text-xs text-slate-500 mt-0.5 break-words">
            ${lang === 'si' ? 'පාඨමාලා, සිසුන්, පාරිභෝගික අදහස් සහ වෙබ් සැකසුම් කළමනාකරණය' : 'Manage courses, students, customer reviews, and site branding'}
          </p>
        </div>
        <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2 w-full xl:w-auto min-w-0">
          ${tabs
            .map(
              (tab) => `
            <button
              data-admin-tab="${tab.id}"
              class="inline-flex items-center justify-start gap-2 px-3 sm:px-3.5 py-2.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold leading-tight text-left whitespace-normal sm:whitespace-nowrap sm:shrink-0 min-w-0 transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#3A86FF] text-white'
                  : 'bg-[#F8FAFC] border border-slate-200/80 text-slate-600 hover:text-slate-900'
              }"
            >
              ${iconSvg(tab.icon, 'w-4 h-4 shrink-0')}
              <span class="min-w-0 break-words">${escapeHtml(tab.label)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${loading ? `<div class="bg-white rounded-2xl border border-slate-200/80 p-8 text-center text-sm text-slate-500">Loading records...</div>` : ''}

      ${activeTab === 'overview' ? renderOverviewTab({ users, courses, employees, totalRevenue, bundleUsers, singleUsers, activeUsers, settings }) : ''}
      ${activeTab === 'users' ? renderUsersTab({ users, courses, userSearch, settings }) : ''}
      ${activeTab === 'courses' ? renderCoursesTab({ courses, settings, editingCourseId, confirmDeleteCourseId }) : ''}
      ${activeTab === 'reviews' ? renderReviewsTab({ reviews }) : ''}
      ${activeTab === 'employees' ? renderEmployeesTab({ employees }) : ''}
      ${activeTab === 'settings' ? renderSettingsTab({ settings }) : ''}
    </div>
  `;
}

function renderOverviewTab({ users, courses, employees, totalRevenue, bundleUsers, singleUsers, activeUsers, settings }) {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Column 1: Catalog Breakdown -->
      <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-base font-bold text-slate-900">Catalog (${courses.length})</h2>
          <button
            data-seed-initial-courses
            class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              courses.length === 0
                ? 'bg-[#2EC4B6] hover:bg-teal-600 text-white'
                : 'bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:text-slate-900'
            }"
          >
            Seed Initial 20 Courses
          </button>
        </div>
        ${
          courses.length === 0
            ? `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                No courses found in Firestore yet. Click <strong>Seed Initial 20 Courses</strong> above to upload all 20 Sinhala & English courses in one click.
              </div>`
            : `<div class="space-y-3">
                ${courses
                  .slice(0, 5)
                  .map((c) => {
                    const status = getCourseStatus(c);
                    const badgeClass =
                      status === 'free'
                        ? 'text-emerald-600'
                        : status === 'coming_soon'
                        ? 'text-amber-600'
                        : 'text-slate-700';
                    const badgeText =
                      status === 'free'
                        ? 'FREE'
                        : status === 'coming_soon'
                        ? 'COMING SOON'
                        : `Rs. ${c.price}`;
                    return `
                  <div class="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-100">
                    <div class="flex items-center gap-3 min-w-0">
                      <img
                        src="${escapeHtml(c.thumbnail || DEFAULT_COVER)}"
                        alt="${escapeHtml(c.titleEn)}"
                        referrerPolicy="no-referrer"
                        class="w-14 h-9 rounded-lg object-cover bg-slate-200 shrink-0"
                      />
                      <div class="min-w-0">
                        <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(c.titleSi)}</div>
                        <div class="text-[11px] text-slate-500 truncate">${escapeHtml(c.titleEn)}</div>
                      </div>
                    </div>
                    <span class="text-xs font-bold tabular-nums shrink-0 ${badgeClass}">
                      ${badgeText}
                    </span>
                  </div>`;
                  })
                  .join('')}
              </div>`
        }
      </div>

      <!-- Column 2: Monthly Growth & KPI Cards -->
      <div class="lg:col-span-4 space-y-5">
        <div class="bg-white rounded-2xl border border-slate-200/80 p-5">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h2 class="text-base font-bold text-slate-900">Monthly Growth</h2>
              <p class="text-xs text-slate-400">Student enrollments & bundle sales</p>
            </div>
            <div class="w-9 h-9 rounded-xl bg-[#F8FAFC] text-[#3A86FF] flex items-center justify-center">
              ${iconSvg('chart', 'w-4 h-4')}
            </div>
          </div>
          <svg viewBox="0 0 320 130" class="w-full h-32">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#3A86FF" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#3A86FF" stop-opacity="0.0" />
              </linearGradient>
            </defs>
            <path d="M 15 105 C 55 85, 75 72, 115 68 C 155 64, 175 78, 215 44 C 245 20, 275 24, 305 14 L 305 112 L 15 112 Z" fill="url(#chartGrad)" />
            <path d="M 15 105 C 55 85, 75 72, 115 68 C 155 64, 175 78, 215 44 C 245 20, 275 24, 305 14" fill="none" stroke="#3A86FF" stroke-width="3" stroke-linecap="round" />
            <g class="fill-slate-400 text-[10px]">
              <text x="14" y="126">Jul</text>
              <text x="72" y="126">Aug</text>
              <text x="130" y="126">Sep</text>
              <text x="188" y="126">Oct</text>
              <text x="246" y="126">Nov</text>
              <text x="294" y="126">Dec</text>
            </g>
          </svg>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-[#FFBE0B] rounded-2xl p-5 text-slate-900">
            <div class="text-xs font-semibold opacity-80">Total Revenue</div>
            <div class="text-xl sm:text-2xl font-extrabold mt-1 tabular-nums">Rs. ${totalRevenue.toLocaleString()}</div>
            <div class="text-[11px] font-medium mt-2 opacity-80 tabular-nums">${activeUsers} Active Paid Users</div>
          </div>
          <div class="bg-[#FF4D6D] rounded-2xl p-5 text-white">
            <div class="text-xs font-semibold opacity-90">All-Access (Rs. ${settings.bundlePrice})</div>
            <div class="text-xl sm:text-2xl font-extrabold mt-1 tabular-nums">${bundleUsers} Bundles</div>
            <div class="text-[11px] font-medium mt-2 opacity-90 tabular-nums">${singleUsers} Single Course</div>
          </div>
        </div>
      </div>

      <!-- Column 3: Recent Paid Students -->
      <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-bold text-slate-900">Recent Paid Students</h2>
          <button data-admin-tab="users" class="text-xs font-semibold text-[#3A86FF] hover:underline">Manage All</button>
        </div>
        ${
          users.length === 0
            ? `<div class="p-4 rounded-xl bg-[#F8FAFC] text-xs text-slate-500">No students added yet. Go to User Access Manager to activate a phone number.</div>`
            : `<div class="space-y-3">
                ${users
                  .slice(0, 4)
                  .map(
                    (u) => `
                  <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC]">
                    <div>
                      <div class="text-xs font-bold text-slate-900">${escapeHtml(u.name || `0${u.phone}`)}</div>
                      <div class="text-[11px] text-slate-500 tabular-nums">0${escapeHtml(u.phone)} · ${escapeHtml(u.plan)}</div>
                    </div>
                    <span class="text-xs font-bold tabular-nums ${u.active ? 'text-emerald-600' : 'text-rose-600'}">
                      ${u.active ? 'Active' : 'Paused'}
                    </span>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Active Staff / Employees</span>
          <span class="font-bold text-slate-900 tabular-nums">${employees.length}</span>
        </div>
      </div>
    </div>
  `;
}

function renderUsersTab({ users, courses, userSearch, settings }) {
  const q = userSearch.trim().toLowerCase();
  const filtered = users.filter(
    (u) =>
      !q ||
      String(u.phone).includes(q) ||
      String(u.name || '').toLowerCase().includes(q)
  );

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Add / Activate Customer Form -->
      <form id="form-add-user" class="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 h-fit">
        <h2 class="text-base font-bold text-slate-900">Activate Paid Student</h2>
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
            <input name="phone" required placeholder="0771234567 or +94771234567" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3A86FF]" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Student Name</label>
            <input name="name" placeholder="e.g. Nadeesha S." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3A86FF]" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Access Plan</label>
              <select id="user-plan-select" name="plan" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option value="bundle">All-Access (Rs. ${settings.bundlePrice})</option>
                <option value="single">Single Course (Rs. ${settings.singlePrice})</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Amount Paid (LKR)</label>
              <input id="user-amount-input" name="amountPaid" type="number" value="${settings.bundlePrice}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tabular-nums" />
            </div>
          </div>
          <div id="single-course-picker" class="hidden">
            <label class="block text-xs font-semibold text-slate-600 mb-1">Unlocked Single Course</label>
            <select name="singleCourseId" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
              ${courses.filter((c) => !c.isFree).map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.titleSi)} (${escapeHtml(c.titleEn)})</option>`).join('')}
            </select>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-[#2EC4B6] hover:bg-teal-600 text-white font-bold text-sm transition-colors">
            Save & Activate Access
          </button>
        </div>
      </form>

      <!-- Student Table -->
      <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 space-y-4 min-w-0">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 class="text-base font-bold text-slate-900">Registered Students (${filtered.length})</h2>
          <input
            id="admin-user-search"
            value="${escapeHtml(userSearch)}"
            placeholder="Search phone or name..."
            class="px-3.5 py-2 rounded-xl border border-slate-200 text-xs w-full sm:w-64 min-w-0"
          />
        </div>
        <div class="overflow-x-auto max-w-full">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-[11px] font-semibold text-slate-400 border-b border-slate-100">
                <th class="py-2.5 pr-3">Phone & Name</th>
                <th class="py-2.5 px-3">Plan</th>
                <th class="py-2.5 px-3">Phone Lock</th>
                <th class="py-2.5 px-3">Status</th>
                <th class="py-2.5 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              ${
                filtered.length === 0
                  ? `<tr><td colspan="5" class="py-8 text-center text-slate-400">No student records match your filter.</td></tr>`
                  : filtered
                      .map(
                        (u) => `
                  <tr class="hover:bg-[#F8FAFC]">
                    <td class="py-3 pr-3">
                      <div class="font-bold text-slate-900 tabular-nums">0${escapeHtml(u.phone)}</div>
                      <div class="text-slate-500">${escapeHtml(u.name || 'Student')}</div>
                    </td>
                    <td class="py-3 px-3">
                      <div class="font-semibold text-slate-800">${u.plan === 'bundle' || u.plan === 'all' ? 'All-Access' : 'Single'}</div>
                      <div class="text-slate-400 tabular-nums">Rs. ${Number(u.amountPaid || 0).toLocaleString()}</div>
                    </td>
                    <td class="py-3 px-3">
                      ${
                        u.deviceId
                          ? `<span class="text-amber-700 font-medium">Linked</span>`
                          : `<span class="text-slate-400">Ready</span>`
                      }
                    </td>
                    <td class="py-3 px-3">
                      <span class="font-bold ${u.active ? 'text-emerald-600' : 'text-rose-600'}">
                        ${u.active ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td class="py-3 pl-3 text-right space-x-2 whitespace-nowrap">
                      <button data-reset-device="${escapeHtml(u.phone)}" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold">
                        Reset Phone Lock
                      </button>
                      <button data-toggle-user="${escapeHtml(u.phone)}" data-next-active="${!u.active}" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">
                        ${u.active ? 'Disable' : 'Activate'}
                      </button>
                    </td>
                  </tr>`
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderCoursesTab({ courses, settings, editingCourseId, confirmDeleteCourseId }) {
  const editing = editingCourseId ? courses.find((c) => c.id === editingCourseId) : null;
  const editingStatus = editing ? getCourseStatus(editing) : 'paid';
  const currentThumb = editing?.thumbnail || DEFAULT_COVER;
  const courseToDelete = confirmDeleteCourseId
    ? courses.find((c) => c.id === confirmDeleteCourseId)
    : null;
  const categories = resolveCategories(settings);
  const categoryOptions = [...categories];
  if (editing?.category && !categoryOptions.some((c) => c.id === editing.category)) {
    categoryOptions.push({
      id: editing.category,
      nameSi: editing.categorySi || editing.category,
      nameEn: editing.category,
    });
  }

  return `
    ${
      courseToDelete
        ? `
      <div class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4" id="delete-confirm-backdrop">
        <div class="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl space-y-4">
          <h3 class="text-base font-extrabold text-slate-900">Delete Course?</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Are you sure you want to permanently remove <strong>${escapeHtml(courseToDelete.titleSi)} (${escapeHtml(courseToDelete.titleEn)})</strong>? This cannot be undone.
          </p>
          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" id="btn-cancel-delete-course" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
            <button type="button" id="btn-confirm-delete-course" data-course-id="${escapeHtml(courseToDelete.id)}" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">
              Delete Course
            </button>
          </div>
        </div>
      </div>
      `
        : ''
    }

    <!-- Dynamic Category Manager (Keep existing + Add / Delete) -->
    <div class="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 space-y-4 min-w-0">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-bold text-slate-900">Manage Categories (කැටගරි කළමනාකරණය)</h2>
          <p class="text-xs text-slate-500 mt-0.5">Add new course categories or delete unused ones. Updates the Home Page filter and Course Editor live.</p>
        </div>
        <span class="text-xs font-bold text-slate-500 tabular-nums shrink-0">${categories.length} Categories</span>
      </div>

      <div class="flex flex-wrap gap-2">
        ${
          categories.length === 0
            ? `<div class="text-xs text-slate-400">No categories yet. Add one below.</div>`
            : categories
                .map((cat) => {
                  const count = courses.filter((c) => c.category === cat.id).length;
                  return `
                    <div class="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-xs">
                      <span class="font-bold text-slate-800">${escapeHtml(cat.nameSi)}</span>
                      <span class="text-slate-400">/</span>
                      <span class="font-medium text-slate-600">${escapeHtml(cat.nameEn)}</span>
                      <span class="text-[10px] font-bold text-slate-400 tabular-nums">(${count})</span>
                      <button
                        type="button"
                        data-delete-category="${escapeHtml(cat.id)}"
                        title="Delete Category"
                        aria-label="Delete ${escapeHtml(cat.nameEn)}"
                        class="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        ${iconSvg('trash', 'w-3.5 h-3.5')}
                      </button>
                    </div>
                  `;
                })
                .join('')
        }
      </div>

      <form id="form-add-category" class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2 border-t border-slate-100">
        <input
          name="nameSi"
          required
          maxlength="60"
          placeholder="Sinhala Category (උදා: මැහුම් සහ විලාසිතා)"
          class="sm:col-span-5 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
        />
        <input
          name="nameEn"
          required
          maxlength="60"
          placeholder="English Category (e.g., Sewing & Fashion)"
          class="sm:col-span-5 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
        />
        <button
          type="submit"
          class="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2EC4B6] hover:bg-teal-600 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
        >
          ${iconSvg('plus', 'w-4 h-4 shrink-0')}
          <span>Add</span>
        </button>
      </form>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Add / Edit Course Form -->
      <form id="form-save-course" class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-3.5 h-fit min-w-0">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-bold text-slate-900">${editing ? 'Edit Course' : 'Add New Course'}</h2>
          ${editing ? `<button type="button" id="btn-cancel-edit-course" class="text-xs font-semibold text-slate-500 hover:text-slate-900">Cancel Edit</button>` : ''}
        </div>
        <input type="hidden" name="courseId" value="${escapeHtml(editing?.id || '')}" />

        <!-- Cover Image Upload & Live 16:9 Preview -->
        <div class="space-y-2 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
          <label class="block text-xs font-semibold text-slate-700">16:9 Cover Image</label>
          <div class="aspect-video w-full rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
            <img
              id="course-thumb-preview"
              src="${escapeHtml(currentThumb)}"
              alt="Cover preview"
              referrerPolicy="no-referrer"
              onerror="this.onerror=null;this.src='${DEFAULT_COVER}';"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex flex-col sm:flex-row gap-2 pt-1">
            <label class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer shrink-0">
              <span>Upload Photo</span>
              <input id="course-image-upload" type="file" accept="image/*" class="hidden" />
            </label>
            <input
              id="course-thumb-input"
              name="thumbnail"
              type="text"
              value="${escapeHtml(currentThumb)}"
              placeholder="Or paste Image URL..."
              class="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700"
            />
          </div>
          <p id="course-image-status" class="text-[11px] text-slate-500">
            Upload any photo (auto-cropped to 16:9) or paste an image link.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Order #</label>
            <input name="order" type="number" required value="${editing ? editing.order : courses.length + 1}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Category</label>
            <select name="category" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
              ${categoryOptions
                .map(
                  (cat) =>
                    `<option value="${escapeHtml(cat.id)}" ${editing?.category === cat.id ? 'selected' : ''}>${escapeHtml(cat.nameEn)} (${escapeHtml(cat.nameSi)})</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Sinhala Title</label>
          <input name="titleSi" required value="${escapeHtml(editing?.titleSi || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">English Title</label>
          <input name="titleEn" required value="${escapeHtml(editing?.titleEn || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Initial Cost (Si)</label>
            <input name="initialCostSi" required value="${escapeHtml(editing?.initialCostSi || 'රු. 3,500 - 6,000')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Initial Cost (En)</label>
            <input name="initialCostEn" required value="${escapeHtml(editing?.initialCostEn || 'Rs. 3,500 - 6,000')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Monthly Income (Si)</label>
            <input name="monthlyIncomeSi" required value="${escapeHtml(editing?.monthlyIncomeSi || 'රු. 35,000 - 70,000')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Monthly Income (En)</label>
            <input name="monthlyIncomeEn" required value="${escapeHtml(editing?.monthlyIncomeEn || 'Rs. 35,000 - 70,000')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 items-end">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Course Status</label>
            <select id="course-status-select" name="status" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white font-semibold text-slate-800">
              <option value="free" ${editingStatus === 'free' ? 'selected' : ''}>Free (නොමිලේ)</option>
              <option value="paid" ${editingStatus === 'paid' ? 'selected' : ''}>Paid (මුදල් ගෙවා කියවන)</option>
              <option value="coming_soon" ${editingStatus === 'coming_soon' ? 'selected' : ''}>Coming Soon (ඊළඟට එන)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Price (LKR)</label>
            <input id="course-price-input" name="price" type="number" value="${editingStatus === 'paid' ? (editing?.price || 500) : 0}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Curiosity Topics (Si, 1 per line)</label>
          <textarea name="hooksSi" rows="3" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs">${escapeHtml((editing?.curiosityHooksSi || []).join('\n'))}</textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Curiosity Topics (En, 1 per line)</label>
          <textarea name="hooksEn" rows="3" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs">${escapeHtml((editing?.curiosityHooksEn || []).join('\n'))}</textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Preview Lesson (Si)</label>
          <textarea name="previewLessonSi" rows="2" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs">${escapeHtml(editing?.previewLessonSi || '')}</textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Preview Lesson (En)</label>
          <textarea name="previewLessonEn" rows="2" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs">${escapeHtml(editing?.previewLessonEn || '')}</textarea>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <label class="block text-xs font-semibold text-slate-700" for="course-full-content-si">
              Full Lesson Content (Si — HTML Supported)
            </label>
            <button
              type="button"
              id="btn-toggle-preview-si"
              class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700"
            >
              Preview HTML
            </button>
          </div>
          <textarea
            id="course-full-content-si"
            name="fullContentSi"
            rows="8"
            placeholder="Paste HTML here (e.g., &lt;h2&gt;පාඩම 1&lt;/h2&gt;&lt;p&gt;විස්තරය...&lt;/p&gt;) or plain text"
            class="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-xs leading-relaxed"
          >${escapeHtml(editing?.fullContentSi || '')}</textarea>
          <div id="preview-content-si" class="hidden rounded-xl border border-teal-200 bg-white p-4 max-h-80 overflow-y-auto"></div>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <label class="block text-xs font-semibold text-slate-700" for="course-full-content-en">
              Full Lesson Content (En — HTML Supported)
            </label>
            <button
              type="button"
              id="btn-toggle-preview-en"
              class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700"
            >
              Preview HTML
            </button>
          </div>
          <textarea
            id="course-full-content-en"
            name="fullContentEn"
            rows="8"
            placeholder="Paste HTML here (e.g., &lt;h2&gt;Lesson 1&lt;/h2&gt;&lt;p&gt;Details...&lt;/p&gt;) or plain text"
            class="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-xs leading-relaxed"
          >${escapeHtml(editing?.fullContentEn || '')}</textarea>
          <div id="preview-content-en" class="hidden rounded-xl border border-teal-200 bg-white p-4 max-h-80 overflow-y-auto"></div>
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-[#3A86FF] hover:bg-blue-600 text-white font-bold text-sm transition-colors">
          ${editing ? 'Update Course' : 'Publish Course'}
        </button>
      </form>

      <!-- Course List -->
      <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3">
        <div class="flex items-center justify-between gap-3">
          <h2 class="text-base font-bold text-slate-900">All Courses (${courses.length})</h2>
          <button
            data-seed-initial-courses
            class="px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
              courses.length === 0
                ? 'bg-[#2EC4B6] hover:bg-teal-600 text-white'
                : 'bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:text-slate-900'
            }"
          >
            Seed Initial 20 Courses
          </button>
        </div>
        ${
          courses.length === 0
            ? `<div class="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-center space-y-2">
                <p class="text-xs text-slate-600">Firestore <code>courses</code> collection is currently empty.</p>
                <p class="text-xs text-slate-500">Click <strong>Seed Initial 20 Courses</strong> above to upload the 20 pre-built Sinhala/English courses.</p>
              </div>`
            : `<div class="divide-y divide-slate-100">
                ${courses
                  .map((c) => {
                    const st = getCourseStatus(c);
                    const statusText =
                      st === 'free' ? 'FREE' : st === 'coming_soon' ? 'COMING SOON (ඊළඟට එන)' : `PAID · Rs. ${c.price}`;
                    return `
                  <div class="py-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      <img
                        src="${escapeHtml(c.thumbnail || DEFAULT_COVER)}"
                        alt="${escapeHtml(c.titleEn)}"
                        referrerPolicy="no-referrer"
                        onerror="this.onerror=null;this.src='${DEFAULT_COVER}';"
                        class="w-16 h-9 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div class="min-w-0">
                        <div class="text-sm font-bold text-slate-900 truncate">${c.order}. ${escapeHtml(c.titleSi)}</div>
                        <div class="text-xs truncate ${st === 'coming_soon' ? 'text-amber-700 font-semibold' : st === 'free' ? 'text-emerald-700 font-semibold' : 'text-slate-500'}">
                          ${escapeHtml(c.titleEn)} · ${escapeHtml(statusText)}
                        </div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <button data-edit-course="${escapeHtml(c.id)}" class="p-2 rounded-lg bg-[#F8FAFC] border border-slate-200/80 hover:bg-slate-100 text-slate-700" title="Edit">
                        ${iconSvg('edit', 'w-4 h-4')}
                      </button>
                      <button data-delete-course="${escapeHtml(c.id)}" class="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600" title="Delete">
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
  `;
}

function renderEmployeesTab({ employees }) {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form id="form-add-employee" class="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 h-fit">
        <h2 class="text-base font-bold text-slate-900">Add Staff / Employee</h2>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
          <input name="name" required placeholder="e.g. Kasuni Silva" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Phone / Contact</label>
          <input name="contact" required placeholder="0712345678" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Email (optional)</label>
          <input name="email" type="email" placeholder="staff@example.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Role</label>
          <select name="role" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="Customer Support">Customer Support</option>
            <option value="Content Editor">Content Editor</option>
            <option value="Manager">Manager</option>
          </select>
        </div>
        <div class="flex gap-4 pt-1 text-xs font-semibold text-slate-700">
          <label class="flex items-center gap-2"><input type="checkbox" name="canManageUsers" checked /> Manage Students</label>
          <label class="flex items-center gap-2"><input type="checkbox" name="canEditCourses" /> Edit Courses</label>
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-[#2EC4B6] hover:bg-teal-600 text-white font-bold text-sm">
          Add Employee
        </button>
      </form>

      <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
        <h2 class="text-base font-bold text-slate-900">Team Members (${employees.length})</h2>
        ${
          employees.length === 0
            ? `<div class="p-6 rounded-xl bg-[#F8FAFC] text-xs text-slate-500 text-center">No staff members added yet.</div>`
            : `<div class="divide-y divide-slate-100">
                ${employees
                  .map(
                    (emp) => `
                  <div class="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div class="text-sm font-bold text-slate-900">${escapeHtml(emp.name)}</div>
                      <div class="text-xs text-slate-500">${escapeHtml(emp.role)} · ${escapeHtml(emp.contact)} ${emp.email ? `· ${escapeHtml(emp.email)}` : ''}</div>
                    </div>
                    <button data-delete-emp="${escapeHtml(emp.id)}" class="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600">
                      ${iconSvg('trash', 'w-4 h-4')}
                    </button>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>
    </div>
  `;
}

function renderReviewsTab({ reviews = [] }) {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form id="form-add-review" class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 h-fit">
        <h2 class="text-base font-bold text-slate-900">Upload Customer Review Screenshot</h2>
        <p class="text-xs text-slate-500">
          Upload real WhatsApp or Facebook review screenshots. They appear automatically in the Home Page gallery.
        </p>

        <div class="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 space-y-3">
          <div class="bg-white rounded-lg border border-slate-200/80 overflow-hidden flex items-center justify-center h-48">
            <img
              id="review-image-preview"
              src="${DEFAULT_COVER}"
              alt="Review preview"
              referrerPolicy="no-referrer"
              class="max-h-full max-w-full object-contain"
            />
          </div>
          <label class="block text-center px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer transition-colors">
            Choose Screenshot Image
            <input id="review-image-upload" type="file" accept="image/*" class="hidden" />
          </label>
          <p id="review-image-status" class="text-[11px] text-slate-500 text-center">
            Recommended: WhatsApp or Facebook screenshot (auto-compressed)
          </p>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Or Paste Screenshot Image URL</label>
          <input
            id="review-image-input"
            name="imageUrl"
            required
            placeholder="https://... or upload above"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Optional Short Caption</label>
          <input
            name="caption"
            maxlength="240"
            placeholder="e.g., First Rs. 25,000 profit month — Kandy"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-[#2EC4B6] hover:bg-teal-600 text-white font-bold text-sm transition-colors">
          Publish Review Screenshot
        </button>
      </form>

      <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-bold text-slate-900">Published Reviews (${reviews.length})</h2>
        </div>

        ${
          reviews.length === 0
            ? `<div class="p-8 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-center text-xs text-slate-500">
                No review screenshots uploaded yet. Upload your first WhatsApp or Facebook review on the left.
              </div>`
            : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${reviews
                  .map(
                    (rev) => `
                  <div class="rounded-xl border border-slate-200/80 bg-[#F8FAFC] overflow-hidden flex flex-col justify-between">
                    <div class="p-2 bg-white">
                      <img
                        src="${escapeHtml(rev.imageUrl)}"
                        alt="${escapeHtml(rev.caption || 'Customer review')}"
                        referrerPolicy="no-referrer"
                        class="w-full h-44 object-contain"
                      />
                    </div>
                    <div class="p-3 flex items-center justify-between gap-3 border-t border-slate-200/70">
                      <span class="text-xs text-slate-700 font-medium truncate">
                        ${escapeHtml(rev.caption || 'Customer Review')}
                      </span>
                      <button
                        type="button"
                        data-delete-review="${escapeHtml(rev.id)}"
                        class="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 shrink-0"
                        title="Delete Review"
                      >
                        ${iconSvg('trash', 'w-4 h-4')}
                      </button>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>
    </div>
  `;
}

function renderSettingsTab({ settings }) {
  const logoPreviewUrl = settings.siteLogoUrl || '';
  const faviconPreviewUrl = settings.faviconUrl || '';

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form id="form-save-settings" class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-5 min-w-0">
        <div>
          <h2 class="text-base font-bold text-slate-900">Site Branding, WhatsApp & Pricing Settings</h2>
          <p class="text-xs text-slate-500 mt-0.5">Changes update the Header, Footer, Browser Tab Favicon, Login Modal, and Certificates in real time.</p>
        </div>

        <!-- Branding: Site Name (Si/En) & Logo Upload -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Site Name (Sinhala)</label>
            <input name="siteNameSi" required value="${escapeHtml(settings.siteNameSi || 'සවිය ඇකඩමි')}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Site Name (English)</label>
            <input name="siteNameEn" required value="${escapeHtml(settings.siteNameEn || 'Saviya Academy')}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
          </div>
        </div>

        <div class="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-12 h-12 rounded-xl border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0">
                ${
                  logoPreviewUrl
                    ? `<img id="site-logo-preview" src="${escapeHtml(logoPreviewUrl)}" alt="Logo preview" referrerpolicy="no-referrer" class="w-full h-full object-cover" /><span id="site-logo-fallback" class="hidden text-base font-extrabold text-[#2EC4B6]">${escapeHtml((settings.siteNameEn || 'S').charAt(0).toUpperCase())}</span>`
                    : `<img id="site-logo-preview" src="" alt="Logo preview" class="hidden w-full h-full object-cover" /><span id="site-logo-fallback" class="text-base font-extrabold text-[#2EC4B6]">${escapeHtml((settings.siteNameEn || 'S').charAt(0).toUpperCase())}</span>`
                }
              </div>
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-800">Custom Site Logo</div>
                <div id="site-logo-status" class="text-[11px] text-slate-500">Upload a square PNG/JPG or paste an image URL</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <label class="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer">
                Upload Logo
                <input id="site-logo-upload" type="file" accept="image/*" class="hidden" />
              </label>
              <button type="button" id="btn-clear-logo" class="px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500 hover:text-rose-600">
                Clear
              </button>
            </div>
          </div>
          <input
            id="site-logo-input"
            name="siteLogoUrl"
            value="${escapeHtml(logoPreviewUrl)}"
            placeholder="https://... (or upload logo above)"
            class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs"
          />
        </div>

        <!-- Website Favicon (Browser Tab Icon) -->
        <div class="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0 p-1">
                ${
                  faviconPreviewUrl
                    ? `<img id="site-favicon-preview" src="${escapeHtml(faviconPreviewUrl)}" alt="Favicon preview" referrerpolicy="no-referrer" class="w-8 h-8 object-contain rounded" /><span id="site-favicon-fallback" class="hidden w-7 h-7 rounded-lg bg-[#2EC4B6] text-white flex items-center justify-center text-xs font-extrabold">S</span>`
                    : `<img id="site-favicon-preview" src="" alt="Favicon preview" class="hidden w-8 h-8 object-contain rounded" /><span id="site-favicon-fallback" class="w-7 h-7 rounded-lg bg-[#2EC4B6] text-white flex items-center justify-center text-xs font-extrabold">S</span>`
                }
              </div>
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-800">Website Favicon (Browser Tab Icon)</div>
                <div id="site-favicon-status" class="text-[11px] text-slate-500">Upload a square icon (auto-resized to 64x64 PNG) or paste an image URL</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <label class="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer">
                Upload Icon
                <input id="site-favicon-upload" type="file" accept="image/*,.ico" class="hidden" />
              </label>
              <button type="button" id="btn-clear-favicon" class="px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500 hover:text-rose-600">
                Clear
              </button>
            </div>
          </div>
          <input
            id="site-favicon-input"
            name="faviconUrl"
            value="${escapeHtml(faviconPreviewUrl)}"
            placeholder="https://... (or upload square icon above)"
            class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Business WhatsApp Number (with country code, no +)</label>
          <input name="whatsappNumber" required value="${escapeHtml(settings.whatsappNumber)}" placeholder="94777101011" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tabular-nums" />
        </div>

        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Single (LKR)</label>
            <input name="singlePrice" type="number" required value="${settings.singlePrice}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">3-Pack (LKR)</label>
            <input name="threePackPrice" type="number" required value="${settings.threePackPrice}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">All-Access (LKR)</label>
            <input name="bundlePrice" type="number" required value="${settings.bundlePrice}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Affiliate Commission (%)</label>
            <input name="affiliateCommissionPercent" type="number" min="0" max="100" required value="${settings.affiliateCommissionPercent ?? 20}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Offer Slots Remaining</label>
            <input name="promoSlotsRemaining" type="number" required value="${settings.promoSlotsRemaining}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tabular-nums" />
          </div>
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-[#3A86FF] hover:bg-blue-600 text-white font-bold text-sm">
          Update Live Storefront Settings
        </button>
      </form>

      <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 h-fit">
        <h2 class="text-base font-bold text-slate-900">Quick Storefront Summary</h2>
        <div class="space-y-2.5 text-xs text-slate-600">
          <div class="flex items-center justify-between py-2 border-b border-slate-100">
            <span>Site Name</span>
            <span class="font-bold text-slate-900">${escapeHtml(settings.siteNameSi || 'සවිය ඇකඩමි')} / ${escapeHtml(settings.siteNameEn || 'Saviya Academy')}</span>
          </div>
          <div class="flex items-center justify-between py-2 border-b border-slate-100">
            <span>Active WhatsApp Number</span>
            <span class="font-bold text-slate-900 tabular-nums">+${escapeHtml(settings.whatsappNumber)}</span>
          </div>
          <div class="flex items-center justify-between py-2 border-b border-slate-100">
            <span>Single Course / All-Access Bundle</span>
            <span class="font-bold text-slate-900 tabular-nums">Rs. ${settings.singlePrice} / Rs. ${settings.bundlePrice}</span>
          </div>
          <div class="flex items-center justify-between py-2 border-b border-slate-100">
            <span>Affiliate Commission</span>
            <span class="font-bold text-[#2EC4B6] tabular-nums">${settings.affiliateCommissionPercent ?? 20}%</span>
          </div>
          <div class="flex items-center justify-between py-2">
            <span>Offer Seats Remaining</span>
            <span class="font-bold text-[#FF4D6D] tabular-nums">${settings.promoSlotsRemaining}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Attaches interactive Admin Dashboard event listeners.
 */
export function bindAdminEvents({ container, adminState, appState, rerender, notify }) {

  container.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.activeTab = btn.getAttribute('data-admin-tab');
      rerender();
    });
  });

  container.querySelectorAll('[data-seed-initial-courses]').forEach((seedBtn) => {
    seedBtn.addEventListener('click', async () => {
      const originalText = seedBtn.textContent;
      seedBtn.disabled = true;
      seedBtn.textContent = 'Seeding...';
      try {
        const res = await seedInitialCoursesIfEmpty();
        if (res?.seeded) {
          notify(`Uploaded ${res.count} courses to Firestore!`);
        } else {
          notify('Firestore already contains courses. Seeding skipped.');
        }
      } catch {
        notify('Could not seed courses. Check Firestore rules and permissions.', true);
      } finally {
        seedBtn.disabled = false;
        seedBtn.textContent = originalText;
      }
    });
  });

  const planSelect = container.querySelector('#user-plan-select');
  const amountInput = container.querySelector('#user-amount-input');
  const singlePicker = container.querySelector('#single-course-picker');
  if (planSelect && amountInput && singlePicker) {
    planSelect.addEventListener('change', () => {
      if (planSelect.value === 'single') {
        singlePicker.classList.remove('hidden');
        amountInput.value = appState.settings.singlePrice;
      } else {
        singlePicker.classList.add('hidden');
        amountInput.value = appState.settings.bundlePrice;
      }
    });
  }

  const addUserForm = container.querySelector('#form-add-user');
  if (addUserForm) {
    addUserForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(addUserForm);
      const norm = normalizeSriLankanPhone(fd.get('phone'));
      if (!norm.valid) {
        notify('Please enter a valid phone number.', true);
        return;
      }
      const plan = fd.get('plan') === 'single' ? 'single' : 'bundle';
      const unlockedCourses = plan === 'single' && fd.get('singleCourseId') ? [String(fd.get('singleCourseId'))] : [];
      try {
        await upsertStudentAccess({
          cleanPhone: norm.cleanPhone,
          name: fd.get('name'),
          plan,
          unlockedCourses,
          amountPaid: Number(fd.get('amountPaid')),
          active: true,
        });
        adminState.users = await fetchAllUsers();
        notify(`Activated 0${norm.cleanPhone}!`);
        rerender();
      } catch {
        notify('Could not activate student. Check Firestore rules and permissions.', true);
      }
    });
  }

  const userSearchInput = container.querySelector('#admin-user-search');
  if (userSearchInput) {
    userSearchInput.addEventListener('input', (e) => {
      adminState.userSearch = e.target.value;
      rerender();
      const el = document.querySelector('#admin-user-search');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
  }

  container.querySelectorAll('[data-reset-device]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const phone = btn.getAttribute('data-reset-device');
      try {
        await resetUserDeviceLock(phone);
        adminState.users = await fetchAllUsers();
        notify(`Phone lock reset for 0${phone}.`);
        rerender();
      } catch {
        notify('Could not reset phone lock.', true);
      }
    });
  });

  container.querySelectorAll('[data-toggle-user]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const phone = btn.getAttribute('data-toggle-user');
      const nextActive = btn.getAttribute('data-next-active') === 'true';
      try {
        await toggleUserActive(phone, nextActive);
        adminState.users = await fetchAllUsers();
        notify(`User 0${phone} ${nextActive ? 'activated' : 'disabled'}.`);
        rerender();
      } catch {
        notify('Could not update student status.', true);
      }
    });
  });

  // Cover Image Upload + URL Input Live Preview
  const imageUploadInput = container.querySelector('#course-image-upload');
  const thumbInput = container.querySelector('#course-thumb-input');
  const thumbPreview = container.querySelector('#course-thumb-preview');
  const imageStatus = container.querySelector('#course-image-status');

  if (imageUploadInput && thumbInput && thumbPreview) {
    imageUploadInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        if (imageStatus) imageStatus.textContent = 'Preparing 16:9 cover image...';
        const dataUrl = await compressImageTo16x9DataUrl(file);
        thumbInput.value = dataUrl;
        thumbPreview.src = dataUrl;
        if (imageStatus) imageStatus.textContent = 'Cover image ready to save!';
      } catch (err) {
        notify(err?.message || 'Could not process image.', true);
        if (imageStatus) imageStatus.textContent = 'Could not load image. Try another photo.';
      }
    });
  }

  if (thumbInput && thumbPreview) {
    thumbInput.addEventListener('input', () => {
      const val = thumbInput.value.trim();
      thumbPreview.src = val || DEFAULT_COVER;
    });
  }

  const courseStatusSelect = container.querySelector('#course-status-select');
  const coursePriceInput = container.querySelector('#course-price-input');
  if (courseStatusSelect && coursePriceInput) {
    courseStatusSelect.addEventListener('change', () => {
      if (courseStatusSelect.value === 'paid') {
        if (!Number(coursePriceInput.value)) {
          coursePriceInput.value = appState.settings.singlePrice || 500;
        }
      } else {
        coursePriceInput.value = 0;
      }
    });
  }

  // Dynamic Category Add & Delete Handlers
  const addCategoryForm = container.querySelector('#form-add-category');
  if (addCategoryForm) {
    addCategoryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(addCategoryForm);
      const nameSi = String(fd.get('nameSi') || '').trim().slice(0, 60);
      const nameEn = String(fd.get('nameEn') || '').trim().slice(0, 60);
      if (!nameSi || !nameEn) {
        notify('Please enter both Sinhala and English category names.', true);
        return;
      }

      const existing = resolveCategories(appState.settings);
      const baseSlug =
        nameEn
          .replace(/[^a-zA-Z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 40) || `cat-${Date.now()}`;
      let catId = baseSlug;
      if (existing.some((c) => c.id.toLowerCase() === catId.toLowerCase())) {
        catId = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
      }

      const nextCategories = [...existing, { id: catId, nameSi, nameEn }];
      try {
        await updateCourseCategories(nextCategories, appState.settings);
        appState.settings = { ...appState.settings, categories: nextCategories };
        notify(`Added category "${nameEn}"!`);
        rerender();
      } catch {
        notify('Could not save category. Check Firestore rules and permissions.', true);
      }
    });
  }

  container.querySelectorAll('[data-delete-category]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const catId = btn.getAttribute('data-delete-category');
      if (!catId) return;
      const existing = resolveCategories(appState.settings);
      const nextCategories = existing.filter((c) => c.id !== catId);
      try {
        await updateCourseCategories(nextCategories, appState.settings);
        appState.settings = { ...appState.settings, categories: nextCategories };
        if (appState.selectedCategory === catId) {
          appState.selectedCategory = 'ALL';
        }
        notify('Category deleted.');
        rerender();
      } catch {
        notify('Could not delete category. Check Firestore rules and permissions.', true);
      }
    });
  });

  // Live HTML Lesson Content Preview Toggles (Si & En)
  const bindHtmlPreview = (toggleId, textareaId, previewId, previewLang) => {
    const toggleBtn = container.querySelector(`#${toggleId}`);
    const textarea = container.querySelector(`#${textareaId}`);
    const previewBox = container.querySelector(`#${previewId}`);
    if (!toggleBtn || !textarea || !previewBox) return;

    const refreshPreview = () => {
      previewBox.innerHTML = renderLessonContent(textarea.value, previewLang);
    };

    toggleBtn.addEventListener('click', () => {
      const isHidden = previewBox.classList.contains('hidden');
      if (isHidden) {
        refreshPreview();
        previewBox.classList.remove('hidden');
        toggleBtn.textContent = 'Hide Preview';
      } else {
        previewBox.classList.add('hidden');
        toggleBtn.textContent = 'Preview HTML';
      }
    });

    textarea.addEventListener('input', () => {
      if (!previewBox.classList.contains('hidden')) {
        refreshPreview();
      }
    });
  };

  bindHtmlPreview('btn-toggle-preview-si', 'course-full-content-si', 'preview-content-si', 'si');
  bindHtmlPreview('btn-toggle-preview-en', 'course-full-content-en', 'preview-content-en', 'en');

  const courseForm = container.querySelector('#form-save-course');
  if (courseForm) {
    courseForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(courseForm);
      const cat = String(fd.get('category') || '').trim();
      const matchedCategory = resolveCategories(appState.settings).find((c) => c.id === cat);
      const status = String(fd.get('status') || 'paid');
      const splitLines = (v) =>
        String(v || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 10);

      const submittedThumb = String(fd.get('thumbnail') || '').trim() || DEFAULT_COVER;

      try {
        await saveCourse(fd.get('courseId') || `course-${Date.now()}`, {
          order: Number(fd.get('order')),
          category: cat || 'General',
          categorySi: matchedCategory?.nameSi || cat || 'ව්‍යාපාර',
          titleSi: fd.get('titleSi'),
          titleEn: fd.get('titleEn'),
          initialCostSi: fd.get('initialCostSi'),
          initialCostEn: fd.get('initialCostEn'),
          monthlyIncomeSi: fd.get('monthlyIncomeSi'),
          monthlyIncomeEn: fd.get('monthlyIncomeEn'),
          status,
          isFree: status === 'free',
          price: status === 'paid' ? Number(fd.get('price')) || appState.settings.singlePrice : 0,
          thumbnail: submittedThumb,
          curiosityHooksSi: splitLines(fd.get('hooksSi')),
          curiosityHooksEn: splitLines(fd.get('hooksEn')),
          previewLessonSi: fd.get('previewLessonSi'),
          previewLessonEn: fd.get('previewLessonEn'),
          fullContentSi: fd.get('fullContentSi'),
          fullContentEn: fd.get('fullContentEn'),
        });
        adminState.editingCourseId = null;
        notify('Course saved!');
        rerender();
      } catch {
        notify('Could not save course. Check Firestore rules and permissions.', true);
      }
    });
  }

  const cancelEditBtn = container.querySelector('#btn-cancel-edit-course');
  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      adminState.editingCourseId = null;
      rerender();
    });
  }

  container.querySelectorAll('[data-edit-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.editingCourseId = btn.getAttribute('data-edit-course');
      rerender();
      document.getElementById('form-save-course')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Delete Course -> opens clean in-page confirmation modal
  container.querySelectorAll('[data-delete-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.confirmDeleteCourseId = btn.getAttribute('data-delete-course');
      rerender();
    });
  });

  container.querySelector('#btn-cancel-delete-course')?.addEventListener('click', () => {
    adminState.confirmDeleteCourseId = null;
    rerender();
  });

  container.querySelector('#delete-confirm-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'delete-confirm-backdrop') {
      adminState.confirmDeleteCourseId = null;
      rerender();
    }
  });

  const confirmDeleteBtn = container.querySelector('#btn-confirm-delete-course');
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener('click', async () => {
      const id = confirmDeleteBtn.getAttribute('data-course-id');
      adminState.confirmDeleteCourseId = null;
      if (adminState.editingCourseId === id) {
        adminState.editingCourseId = null;
      }
      try {
        await removeCourse(id);
        notify('Course deleted.');
        rerender();
      } catch {
        notify('Could not delete course.', true);
      }
    });
  }

  const empForm = container.querySelector('#form-add-employee');
  if (empForm) {
    empForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(empForm);
      try {
        await addEmployee({
          name: fd.get('name'),
          contact: fd.get('contact'),
          email: fd.get('email'),
          role: fd.get('role'),
          canManageUsers: fd.get('canManageUsers') === 'on',
          canEditCourses: fd.get('canEditCourses') === 'on',
        });
        adminState.employees = await fetchAllEmployees();
        notify('Team member added!');
        rerender();
      } catch {
        notify('Could not add team member.', true);
      }
    });
  }

  container.querySelectorAll('[data-delete-emp]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await deleteEmployee(btn.getAttribute('data-delete-emp'));
        adminState.employees = await fetchAllEmployees();
        notify('Employee removed.');
        rerender();
      } catch {
        notify('Could not remove employee.', true);
      }
    });
  });

  // Review Screenshot Upload + Form + Delete
  const reviewUploadInput = container.querySelector('#review-image-upload');
  const reviewImgInput = container.querySelector('#review-image-input');
  const reviewPreview = container.querySelector('#review-image-preview');
  const reviewStatus = container.querySelector('#review-image-status');

  if (reviewUploadInput && reviewImgInput && reviewPreview) {
    reviewUploadInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        if (reviewStatus) reviewStatus.textContent = 'Optimizing review screenshot...';
        const dataUrl = await compressReviewScreenshotDataUrl(file);
        reviewImgInput.value = dataUrl;
        reviewPreview.src = dataUrl;
        if (reviewStatus) reviewStatus.textContent = 'Screenshot ready to publish!';
      } catch (err) {
        notify(err?.message || 'Could not process screenshot.', true);
        if (reviewStatus) reviewStatus.textContent = 'Could not load image. Try another file.';
      }
    });
  }

  if (reviewImgInput && reviewPreview) {
    reviewImgInput.addEventListener('input', () => {
      reviewPreview.src = reviewImgInput.value.trim() || DEFAULT_COVER;
    });
  }

  const addReviewForm = container.querySelector('#form-add-review');
  if (addReviewForm) {
    addReviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(addReviewForm);
      const imageUrl = String(fd.get('imageUrl') || '').trim();
      if (!imageUrl) {
        notify('Please upload or paste a review screenshot first.', true);
        return;
      }
      try {
        await addReview({
          imageUrl,
          caption: fd.get('caption'),
        });
        notify('Review screenshot published!');
        rerender();
      } catch {
        notify('Could not publish review. Check Firestore rules and permissions.', true);
      }
    });
  }

  container.querySelectorAll('[data-delete-review]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await deleteReview(btn.getAttribute('data-delete-review'));
        notify('Review removed.');
        rerender();
      } catch {
        notify('Could not remove review.', true);
      }
    });
  });

  // Site Logo Upload + Live Preview + Clear
  const logoUploadInput = container.querySelector('#site-logo-upload');
  const logoInput = container.querySelector('#site-logo-input');
  const logoPreview = container.querySelector('#site-logo-preview');
  const logoFallback = container.querySelector('#site-logo-fallback');
  const logoStatus = container.querySelector('#site-logo-status');

  const syncLogoPreview = (url) => {
    if (!logoPreview) return;
    if (url) {
      logoPreview.src = url;
      logoPreview.classList.remove('hidden');
      logoFallback?.classList.add('hidden');
    } else {
      logoPreview.src = '';
      logoPreview.classList.add('hidden');
      logoFallback?.classList.remove('hidden');
    }
  };

  if (logoUploadInput && logoInput) {
    logoUploadInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        if (logoStatus) logoStatus.textContent = 'Preparing logo...';
        const dataUrl = await compressLogoDataUrl(file);
        logoInput.value = dataUrl;
        syncLogoPreview(dataUrl);
        if (logoStatus) logoStatus.textContent = 'Logo ready! Click Update Live Storefront Settings.';
      } catch (err) {
        notify(err?.message || 'Could not process logo.', true);
      }
    });
  }

  if (logoInput) {
    logoInput.addEventListener('input', () => {
      syncLogoPreview(logoInput.value.trim());
    });
  }

  container.querySelector('#btn-clear-logo')?.addEventListener('click', () => {
    if (logoInput) logoInput.value = '';
    syncLogoPreview('');
    if (logoStatus) logoStatus.textContent = 'Logo cleared. Save settings to apply.';
  });

  // Website Favicon Upload + Live Preview + Clear
  const faviconUploadInput = container.querySelector('#site-favicon-upload');
  const faviconInput = container.querySelector('#site-favicon-input');
  const faviconPreview = container.querySelector('#site-favicon-preview');
  const faviconFallback = container.querySelector('#site-favicon-fallback');
  const faviconStatus = container.querySelector('#site-favicon-status');

  const syncFaviconPreview = (url) => {
    if (!faviconPreview) return;
    if (url) {
      faviconPreview.src = url;
      faviconPreview.classList.remove('hidden');
      faviconFallback?.classList.add('hidden');
    } else {
      faviconPreview.src = '';
      faviconPreview.classList.add('hidden');
      faviconFallback?.classList.remove('hidden');
    }
  };

  if (faviconUploadInput && faviconInput) {
    faviconUploadInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        if (faviconStatus) faviconStatus.textContent = 'Resizing icon to 64x64 PNG...';
        const dataUrl = await compressFaviconDataUrl(file);
        faviconInput.value = dataUrl;
        syncFaviconPreview(dataUrl);
        if (faviconStatus) faviconStatus.textContent = 'Favicon ready (64x64 PNG)! Click Update Live Storefront Settings.';
      } catch (err) {
        notify(err?.message || 'Could not process favicon.', true);
        if (faviconStatus) faviconStatus.textContent = 'Could not load icon. Try a PNG/JPG/SVG image.';
      }
    });
  }

  if (faviconInput) {
    faviconInput.addEventListener('input', () => {
      syncFaviconPreview(faviconInput.value.trim());
    });
  }

  container.querySelector('#btn-clear-favicon')?.addEventListener('click', () => {
    if (faviconInput) faviconInput.value = '';
    syncFaviconPreview('');
    if (faviconStatus) faviconStatus.textContent = 'Favicon cleared (default icon will apply on save).';
  });

  const settingsForm = container.querySelector('#form-save-settings');
  if (settingsForm) {
    settingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(settingsForm);
      try {
        await updateSiteSettings({
          siteNameSi: fd.get('siteNameSi'),
          siteNameEn: fd.get('siteNameEn'),
          siteLogoUrl: fd.get('siteLogoUrl'),
          faviconUrl: fd.get('faviconUrl'),
          whatsappNumber: fd.get('whatsappNumber'),
          singlePrice: fd.get('singlePrice'),
          threePackPrice: fd.get('threePackPrice'),
          bundlePrice: fd.get('bundlePrice'),
          affiliateCommissionPercent: fd.get('affiliateCommissionPercent'),
          promoSlotsRemaining: fd.get('promoSlotsRemaining'),
          categories: resolveCategories(appState.settings),
        });
        notify('Live storefront settings updated!');
        rerender();
      } catch {
        notify('Could not update settings.', true);
      }
    });
  }
}

export async function loadAdminCollections(adminState) {
  adminState.loading = true;
  try {
    const [users, employees, reviews] = await Promise.all([
      fetchAllUsers(),
      fetchAllEmployees(),
      fetchAllReviews(),
    ]);
    adminState.users = users || [];
    adminState.employees = employees || [];
    adminState.reviews = reviews || [];
  } catch {
    adminState.users = [];
    adminState.employees = [];
    adminState.reviews = [];
  } finally {
    adminState.loading = false;
  }
}
