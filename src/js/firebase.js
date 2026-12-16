/**
 * Firebase Initialization & Structured Firestore Error Handling
 * Connected directly to live Firebase project: llm-new-4467e
 *
 * FIREBASE CONSOLE SETUP REMINDER:
 * 1. Authentication -> Sign-in method -> Enable "Email/Password".
 * 2. Authentication -> Users -> Add admin user: 0777101011@admin.local
 * 3. Firestore Database -> Rules -> Paste & publish firestore.rules.
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
} from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyAshTQyVUbSvNPxpo2L7JmFoajF1nZLdis",
  authDomain: "llm-new-4467e.firebaseapp.com",
  projectId: "llm-new-4467e",
  storageBucket: "llm-new-4467e.firebasestorage.app",
  messagingSenderId: "683273001538",
  appId: "1:683273001538:web:392798c21dce74f796abdb",
  measurementId: "G-DYG25V5YGG",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
});

/**
 * Structured Firestore error wrapper for permission & connectivity diagnostics.
 * @param {unknown} error
 * @param {string} operationType
 * @param {string | null} path
 */
export function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Startup connectivity validation against live Firestore server.
 */
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Unable to reach Firestore server (client is offline).');
    }
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}
