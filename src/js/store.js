/**
 * Live Firestore Store & Real-Time CRUD Service
 * Reads and writes courses, settings/general, users, and employees directly to Firestore.
 */

import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase.js';
import { INITIAL_COURSES, INITIAL_SETTINGS, DEFAULT_CATEGORIES } from './courses-data.js';

/**
 * Returns sanitized categories list from settings, falling back to DEFAULT_CATEGORIES
 * when settings have not explicitly saved a categories array yet.
 */
export function resolveCategories(settings) {
  if (Array.isArray(settings?.categories)) {
    return settings.categories
      .filter((c) => c && typeof c.id === 'string' && c.id.trim())
      .map((c) => ({
        id: String(c.id).trim().slice(0, 60),
        nameSi: String(c.nameSi || c.nameEn || c.id).trim().slice(0, 60),
        nameEn: String(c.nameEn || c.nameSi || c.id).trim().slice(0, 60),
      }));
  }
  return DEFAULT_CATEGORIES;
}

/**
 * Normalizes a course status from either explicit `status` or legacy `isFree` boolean.
 */
export function getCourseStatus(course) {
  if (course?.status === 'coming_soon' || course?.status === 'free' || course?.status === 'paid') {
    return course.status;
  }
  return course?.isFree ? 'free' : 'paid';
}

/**
 * Subscribes to live Firestore `courses` and `settings/general`.
 */
export function subscribeStorefront({ onCourses, onSettings, onReviews, onError }) {
  const coursesQuery = query(
    collection(db, 'courses'),
    orderBy('order', 'asc'),
    limit(100)
  );

  const unsubCourses = onSnapshot(
    coursesQuery,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onCourses(list, false);
    },
    (error) => {
      onCourses([], false);
      if (onError) onError(error);
      try {
        handleFirestoreError(error, OperationType.LIST, 'courses');
      } catch {
        // Logged via handleFirestoreError
      }
    }
  );

  // Real-time listener on settings/general (branding, global WhatsApp number, affiliate & pricing)
  const settingsRef = doc(db, 'settings', 'general');
  const unsubSettings = onSnapshot(
    settingsRef,
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        onSettings(
          {
            ...INITIAL_SETTINGS,
            ...data,
            categories: Array.isArray(data.categories) ? data.categories : DEFAULT_CATEGORIES,
          },
          true
        );
      } else {
        onSettings(INITIAL_SETTINGS, false);
      }
    },
    (error) => {
      if (onError) onError(error);
      try {
        handleFirestoreError(error, OperationType.GET, 'settings/general');
      } catch {
        // Logged via handleFirestoreError
      }
    }
  );

  // Real-time listener on customer review screenshots
  const reviewsQuery = query(collection(db, 'reviews'), limit(50));
  const unsubReviews = onSnapshot(
    reviewsQuery,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      if (onReviews) onReviews(list);
    },
    () => {
      if (onReviews) onReviews([]);
    }
  );

  return () => {
    unsubCourses();
    unsubSettings();
    unsubReviews();
  };
}

/**
 * One-click Admin action: uploads the pre-built Sinhala/English courses into
 * the Firestore `courses` collection ONLY if the collection is currently empty.
 * Also initializes `settings/general` if missing.
 */
export async function seedInitialCoursesIfEmpty() {
  try {
    const existingSnap = await getDocs(query(collection(db, 'courses'), limit(1)));
    if (!existingSnap.empty) {
      return { seeded: false, reason: 'already_populated' };
    }

    const batch = writeBatch(db);
    for (const course of INITIAL_COURSES) {
      const { id, ...fields } = course;
      batch.set(doc(db, 'courses', id), {
        ...fields,
        status: course.isFree ? 'free' : 'paid',
        updatedAt: serverTimestamp(),
      });
    }

    const settingsRef = doc(db, 'settings', 'general');
    const settingsSnap = await getDoc(settingsRef);
    if (!settingsSnap.exists()) {
      batch.set(settingsRef, {
        ...INITIAL_SETTINGS,
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
    return { seeded: true, count: INITIAL_COURSES.length };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'courses');
  }
}

// -----------------------------------------------------------------------------
// Admin: Courses CRUD
// -----------------------------------------------------------------------------
export async function saveCourse(courseId, payload) {
  const safeId = (courseId || `course-${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '-');
  const path = `courses/${safeId}`;
  const status = ['free', 'paid', 'coming_soon'].includes(payload.status)
    ? payload.status
    : payload.isFree
      ? 'free'
      : 'paid';
  const isFree = status === 'free';

  const cleanPayload = {
    order: Number(payload.order) || 21,
    titleSi: String(payload.titleSi || '').trim().slice(0, 200),
    titleEn: String(payload.titleEn || '').trim().slice(0, 200),
    category: String(payload.category || 'Crafts').trim().slice(0, 60),
    categorySi: String(payload.categorySi || 'අත්කම් සහ නිර්මාණ').trim().slice(0, 60),
    initialCostSi: String(payload.initialCostSi || '').trim().slice(0, 100),
    initialCostEn: String(payload.initialCostEn || '').trim().slice(0, 100),
    monthlyIncomeSi: String(payload.monthlyIncomeSi || '').trim().slice(0, 100),
    monthlyIncomeEn: String(payload.monthlyIncomeEn || '').trim().slice(0, 100),
    isFree,
    status,
    price: status === 'paid' ? Number(payload.price) || 500 : 0,
    icon: String(payload.icon || 'sparkles').slice(0, 40),
    accentColor: String(payload.accentColor || '#2EC4B6').slice(0, 20),
    thumbnail: String(payload.thumbnail || '/src/assets/images/cover_crafts_gifts_1796889163720.jpg').slice(0, 150000),
    curiosityHooksSi: Array.isArray(payload.curiosityHooksSi) ? payload.curiosityHooksSi.slice(0, 10) : [],
    curiosityHooksEn: Array.isArray(payload.curiosityHooksEn) ? payload.curiosityHooksEn.slice(0, 10) : [],
    previewLessonSi: String(payload.previewLessonSi || '').slice(0, 4000),
    previewLessonEn: String(payload.previewLessonEn || '').slice(0, 4000),
    fullContentSi: String(payload.fullContentSi || '').slice(0, 60000),
    fullContentEn: String(payload.fullContentEn || '').slice(0, 60000),
    relatedCourseIds: Array.isArray(payload.relatedCourseIds) ? payload.relatedCourseIds.slice(0, 5) : [],
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'courses', safeId), cleanPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeCourse(courseId) {
  const path = `courses/${courseId}`;
  try {
    await deleteDoc(doc(db, 'courses', courseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// Admin: User Access Manager
// -----------------------------------------------------------------------------
export async function fetchAllUsers() {
  try {
    const snap = await getDocs(query(collection(db, 'users'), limit(200)));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }
}

export async function upsertStudentAccess({
  cleanPhone,
  name,
  plan,
  unlockedCourses,
  amountPaid,
  active,
}) {
  const path = `users/${cleanPhone}`;
  const ref = doc(db, 'users', cleanPhone);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        name: String(name || snap.data().name || `0${cleanPhone}`).slice(0, 120),
        plan: plan === 'bundle' ? 'bundle' : 'single',
        unlockedCourses: Array.isArray(unlockedCourses) ? unlockedCourses.slice(0, 25) : [],
        amountPaid: Number(amountPaid) || (plan === 'bundle' ? 990 : 500),
        active: Boolean(active),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        phone: cleanPhone,
        name: String(name || `0${cleanPhone}`).slice(0, 120),
        plan: plan === 'bundle' ? 'bundle' : 'single',
        unlockedCourses: Array.isArray(unlockedCourses) ? unlockedCourses.slice(0, 25) : [],
        active: active !== false,
        deviceId: null,
        amountPaid: Number(amountPaid) || (plan === 'bundle' ? 990 : 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastLoginAt: null,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function toggleUserActive(cleanPhone, nextActive) {
  const path = `users/${cleanPhone}`;
  try {
    await updateDoc(doc(db, 'users', cleanPhone), {
      active: Boolean(nextActive),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function resetUserDeviceLock(cleanPhone) {
  const path = `users/${cleanPhone}`;
  try {
    await updateDoc(doc(db, 'users', cleanPhone), {
      deviceId: null,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// -----------------------------------------------------------------------------
// Admin: Global Settings (settings/general)
// -----------------------------------------------------------------------------
export async function updateSiteSettings({
  siteNameSi,
  siteNameEn,
  siteLogoUrl,
  faviconUrl,
  whatsappNumber,
  singlePrice,
  threePackPrice,
  bundlePrice,
  affiliateCommissionPercent,
  promoSlotsRemaining,
  categories,
}) {
  const cleanWa = String(whatsappNumber || '').replace(/[^0-9]/g, '').slice(0, 15);
  const path = 'settings/general';
  const cleanCategories = Array.isArray(categories)
    ? categories
        .filter((c) => c && typeof c.id === 'string' && c.id.trim())
        .slice(0, 40)
        .map((c) => ({
          id: String(c.id).trim().slice(0, 60),
          nameSi: String(c.nameSi || c.nameEn || c.id).trim().slice(0, 60),
          nameEn: String(c.nameEn || c.nameSi || c.id).trim().slice(0, 60),
        }))
    : DEFAULT_CATEGORIES;

  try {
    await setDoc(doc(db, 'settings', 'general'), {
      siteNameSi: String(siteNameSi || 'සවිය ඇකඩමි').trim().slice(0, 120),
      siteNameEn: String(siteNameEn || 'Saviya Academy').trim().slice(0, 120),
      siteLogoUrl: String(siteLogoUrl || '').trim().slice(0, 150000),
      faviconUrl: String(faviconUrl || '').trim().slice(0, 60000),
      whatsappNumber: cleanWa,
      singlePrice: Number(singlePrice) || 500,
      threePackPrice: Number(threePackPrice) || 1200,
      bundlePrice: Number(bundlePrice) || 990,
      affiliateCommissionPercent:
        Number(affiliateCommissionPercent) >= 0 && Number(affiliateCommissionPercent) <= 100
          ? Number(affiliateCommissionPercent)
          : 20,
      promoSlotsRemaining: Number(promoSlotsRemaining) >= 0 ? Number(promoSlotsRemaining) : 14,
      categories: cleanCategories,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateCourseCategories(nextCategories, currentSettings) {
  return updateSiteSettings({
    ...(currentSettings || INITIAL_SETTINGS),
    categories: nextCategories,
  });
}

// -----------------------------------------------------------------------------
// Admin: Customer Review Screenshots (reviews collection)
// -----------------------------------------------------------------------------
export async function fetchAllReviews() {
  try {
    const snap = await getDocs(query(collection(db, 'reviews'), limit(50)));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'reviews');
  }
}

export async function addReview({ imageUrl, caption }) {
  try {
    await addDoc(collection(db, 'reviews'), {
      imageUrl: String(imageUrl || '').trim().slice(0, 250000),
      caption: String(caption || '').trim().slice(0, 240),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'reviews');
  }
}

export async function deleteReview(reviewId) {
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `reviews/${reviewId}`);
  }
}

// -----------------------------------------------------------------------------
// Admin: Employees CRUD
// -----------------------------------------------------------------------------
export async function fetchAllEmployees() {
  try {
    const snap = await getDocs(query(collection(db, 'employees'), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'employees');
  }
}

export async function addEmployee({ name, contact, email, role, canEditCourses, canManageUsers }) {
  try {
    await addDoc(collection(db, 'employees'), {
      name: String(name || '').trim().slice(0, 120),
      contact: String(contact || '').trim().slice(0, 120),
      email: String(email || '').trim().slice(0, 160),
      role: ['Customer Support', 'Content Editor', 'Manager'].includes(role)
        ? role
        : 'Customer Support',
      canEditCourses: Boolean(canEditCourses),
      canManageUsers: Boolean(canManageUsers),
      active: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'employees');
  }
}

export async function deleteEmployee(empId) {
  try {
    await deleteDoc(doc(db, 'employees', empId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `employees/${empId}`);
  }
}

// -----------------------------------------------------------------------------
// Member Tools: Simple Daily Cashbook (users/{cleanPhone}/cashbook)
// -----------------------------------------------------------------------------
export async function fetchCashbookFromFirestore(cleanPhone) {
  if (!/^7[0-9]{8}$/.test(String(cleanPhone || ''))) return null;
  try {
    const snap = await getDocs(
      query(collection(db, 'users', cleanPhone, 'cashbook'), limit(400))
    );
    return snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (
      msg.includes('Missing or insufficient permissions') ||
      error?.code === 'permission-denied'
    ) {
      console.warn(`Cashbook Firestore read skipped for users/${cleanPhone}/cashbook.`);
      return null;
    }
    return null;
  }
}

export async function saveCashbookEntryToFirestore(cleanPhone, entry) {
  if (!/^7[0-9]{8}$/.test(String(cleanPhone || '')) || !entry?.id) return false;
  try {
    await setDoc(doc(db, 'users', cleanPhone, 'cashbook', entry.id), {
      date: String(entry.date || '').slice(0, 10),
      type: entry.type === 'expense' ? 'expense' : 'income',
      note: String(entry.note || '').trim().slice(0, 160),
      amount: Number(entry.amount) || 0,
      createdAtMs: Number(entry.createdAtMs) || Date.now(),
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (
      msg.includes('Missing or insufficient permissions') ||
      error?.code === 'permission-denied'
    ) {
      console.warn(`Cashbook Firestore write skipped for users/${cleanPhone}/cashbook/${entry.id}.`);
      return false;
    }
    return false;
  }
}

export async function deleteCashbookEntryFromFirestore(cleanPhone, entryId) {
  if (!/^7[0-9]{8}$/.test(String(cleanPhone || '')) || !entryId) return false;
  try {
    await deleteDoc(doc(db, 'users', cleanPhone, 'cashbook', entryId));
    return true;
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (
      msg.includes('Missing or insufficient permissions') ||
      error?.code === 'permission-denied'
    ) {
      console.warn(`Cashbook Firestore delete skipped for users/${cleanPhone}/cashbook/${entryId}.`);
      return false;
    }
    return false;
  }
}
