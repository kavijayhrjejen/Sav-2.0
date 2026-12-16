/**
 * Dual-Flow Authentication Engine (Students vs. Admin)
 *
 * - Zero hardcoded passwords or offline demo fallbacks.
 * - Admin (0777101011) authenticates directly via Firebase Auth Email/Password
 *   using "0777101011@admin.local".
 * - Students authenticate directly against live Firestore users/{cleanPhone}
 *   with single-device lock enforcement (deviceId).
 */

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase.js';

export const ADMIN_CLEAN_PHONE = '777101011';
export const ADMIN_AUTH_EMAIL = '0777101011@admin.local';
const DEVICE_ID_KEY = 'saviya_device_id';
const STUDENT_PHONE_KEY = 'saviya_student_phone';

/**
 * Normalizes any Sri Lankan phone input into a clean 9-digit string.
 * @param {string} raw
 */
export function normalizeSriLankanPhone(raw) {
  let digits = String(raw || '').replace(/[^0-9]/g, '');
  if (digits.startsWith('94') && digits.length >= 11) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length >= 10) {
    digits = digits.slice(1);
  }
  const valid = /^7[0-9]{8}$/.test(digits);
  return {
    valid,
    cleanPhone: valid ? digits : '',
    isAdminNumber: valid && digits === ADMIN_CLEAN_PHONE,
  };
}

/**
 * Persistent device identifier stored per browser for single-device lock validation.
 */
export function getOrCreateDeviceId() {
  let deviceId = localStorage.getItem(DEVICE_ID_KEY);
  if (!deviceId) {
    const rand =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    deviceId = `dev_${rand}`;
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
}

function saveRememberedPhone(cleanPhone) {
  localStorage.setItem(STUDENT_PHONE_KEY, cleanPhone);
}

export function clearStudentSession() {
  localStorage.removeItem(STUDENT_PHONE_KEY);
  // Clean up any legacy cached session object from earlier builds
  localStorage.removeItem('saviya_student_session');
}

/**
 * Student phone-only login verified directly against live Firestore users/{cleanPhone}.
 * Enforces single-device lock on Firestore.
 * @param {string} cleanPhone
 */
export async function loginStudentWithPhone(cleanPhone) {
  const path = `users/${cleanPhone}`;
  const userRef = doc(db, 'users', cleanPhone);
  const localDeviceId = getOrCreateDeviceId();

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!snap.exists()) {
    return { ok: false, reason: 'not_found' };
  }

  const data = snap.data();
  if (!data.active) {
    return { ok: false, reason: 'inactive' };
  }

  // Enforce single-device lock against live Firestore deviceId
  if (data.deviceId && data.deviceId !== localDeviceId) {
    return { ok: false, reason: 'device_locked' };
  }

  // First-time binding of deviceId directly in Firestore
  if (!data.deviceId) {
    try {
      await updateDoc(userRef, {
        deviceId: localDeviceId,
        lastLoginAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      if (!msg.includes('Missing or insufficient permissions') && error?.code !== 'permission-denied') {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      console.warn(
        `Device lock update skipped for ${path}: publish the updated firestore.rules in Firebase Console to enforce server-side device locking.`
      );
    }
  }

  saveRememberedPhone(cleanPhone);

  return {
    ok: true,
    session: {
      phone: cleanPhone,
      name: data.name || `0${cleanPhone}`,
      plan: data.plan || 'single',
      unlockedCourses: Array.isArray(data.unlockedCourses) ? data.unlockedCourses : [],
      active: true,
      deviceId: localDeviceId,
    },
  };
}

/**
 * Restores a previously signed-in student ONLY after verifying their live
 * Firestore document and single-device lock (no offline/localStorage fallback).
 */
export async function restoreLiveStudentSession() {
  // Remove any legacy local session blob if present
  localStorage.removeItem('saviya_student_session');

  const savedPhone = localStorage.getItem(STUDENT_PHONE_KEY);
  if (!savedPhone || !/^7[0-9]{8}$/.test(savedPhone)) {
    clearStudentSession();
    return null;
  }

  const localDeviceId = getOrCreateDeviceId();
  try {
    const userRef = doc(db, 'users', savedPhone);
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      clearStudentSession();
      return null;
    }

    const data = snap.data();
    if (!data.active || (data.deviceId && data.deviceId !== localDeviceId)) {
      clearStudentSession();
      return null;
    }

    // Re-bind deviceId in Firestore if admin reset the phone lock
    if (!data.deviceId) {
      try {
        await updateDoc(userRef, {
          deviceId: localDeviceId,
          lastLoginAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (updateErr) {
        const msg = updateErr instanceof Error ? updateErr.message : String(updateErr);
        if (!msg.includes('Missing or insufficient permissions') && updateErr?.code !== 'permission-denied') {
          throw updateErr;
        }
      }
    }

    return {
      phone: savedPhone,
      name: data.name || `0${savedPhone}`,
      plan: data.plan || 'single',
      unlockedCourses: Array.isArray(data.unlockedCourses) ? data.unlockedCourses : [],
      active: true,
      deviceId: localDeviceId,
    };
  } catch {
    clearStudentSession();
    return null;
  }
}

/**
 * Authenticates Admin via live Firebase Auth Email/Password.
 * Password is NEVER hardcoded; it comes exclusively from user input.
 * @param {string} password
 */
export async function loginAdminWithPassword(password) {
  const cred = await signInWithEmailAndPassword(auth, ADMIN_AUTH_EMAIL, password);
  return cred.user;
}

export function isFirebaseAdminUser(user) {
  if (!user) return false;
  return (
    user.email === ADMIN_AUTH_EMAIL ||
    (user.email === '101011kavi@gmail.com' && user.emailVerified)
  );
}

export function subscribeAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function logoutCurrentSession() {
  clearStudentSession();
  if (auth.currentUser) {
    await signOut(auth);
  }
}
