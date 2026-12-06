import { initializeApp } from 'firebase/app';
import {
  browserPopupRedirectResolver,
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
    return false;
  }
}

export interface FormattedAuthError {
  code: string;
  message: string;
  needsNewTab: boolean;
}

export function formatFirebaseAuthError(error: unknown): FormattedAuthError {
  const errObj = error as { code?: string; message?: string } | null;
  const code = errObj?.code || '';
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
  const inIframe = typeof window !== 'undefined' && window.self !== window.top;

  switch (code) {
    case 'auth/unauthorized-domain':
      return {
        code,
        message: `Google Sign-In is not authorized for "${hostname}". Open the Console on the authorized app URL or add "${hostname}" under Firebase Console → Authentication → Settings → Authorized domains.`,
        needsNewTab: false,
      };
    case 'auth/web-storage-unsupported':
    case 'auth/operation-not-supported-in-this-environment':
      return {
        code,
        message: inIframe
          ? 'Your browser is blocking third-party cookies/storage inside this embedded preview, which closes the Google Sign-In popup. Open the Console in a new browser tab to sign in.'
          : 'Your browser is blocking storage/cookies required for Google Sign-In. Enable cookies for this site and try again.',
        needsNewTab: inIframe,
      };
    case 'auth/popup-blocked':
      return {
        code,
        message:
          'Your browser blocked the Google Sign-In popup. Allow popups for this site or open the Console in a new browser tab.',
        needsNewTab: inIframe,
      };
    case 'auth/popup-closed-by-user':
      return {
        code,
        message: inIframe
          ? 'The Google Sign-In window closed before completing. When running inside an embedded preview, strict browser privacy settings can auto-close auth popups — try opening the Console in a new tab.'
          : 'The Google Sign-In window closed before sign-in finished. Click Sign in with Google to try again.',
        needsNewTab: inIframe,
      };
    case 'auth/cancelled-popup-request':
      return {
        code,
        message: 'A previous Google Sign-In popup was cancelled. Click Sign in with Google once more.',
        needsNewTab: false,
      };
    case 'auth/network-request-failed':
      return {
        code,
        message: 'Network error while reaching Google Sign-In. Check your connection and try again.',
        needsNewTab: false,
      };
    default:
      return {
        code: code || 'auth/unknown',
        message:
          errObj?.message || 'Unable to complete Google Sign-In. Try opening the Console in a new tab.',
        needsNewTab: inIframe,
      };
  }
}

export function toAdminEmailDocId(email: string): string {
  return email
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_');
}

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
}

export async function signOutUser() {
  return signOut(auth);
}

testConnection();
