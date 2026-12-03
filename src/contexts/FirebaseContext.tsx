import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  onSnapshot,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  auth,
  db,
  formatFirebaseAuthError,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import { ProjectOrderRecord } from '../types';

export const ADMIN_EMAIL = 'nhrafi.personal@gmail.com';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isSigningIn: boolean;
  authError: string;
  firestoreError: string;
  cloudOrders: ProjectOrderRecord[];
  signIn: () => Promise<User | null>;
  signOut: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue>({
  user: null,
  authReady: false,
  isAdmin: false,
  isSigningIn: false,
  authError: '',
  firestoreError: '',
  cloudOrders: [],
  signIn: async () => null,
  signOut: async () => undefined,
});

function toIsoString(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export function mapDocToOrderRecord(
  id: string,
  data: Record<string, unknown>
): ProjectOrderRecord {
  return {
    orderId: String(data.orderId || id),
    createdAt: toIsoString(data.createdAt),
    status:
      (data.status as ProjectOrderRecord['status']) ||
      'Received — Pending Engineering Review',
    storageMode: 'firestore',
    selectedServices: Array.isArray(data.selectedServices)
      ? (data.selectedServices as ProjectOrderRecord['selectedServices'])
      : [],
    serviceTitles: Array.isArray(data.serviceTitles)
      ? (data.serviceTitles as string[])
      : [],
    stage: (data.stage as ProjectOrderRecord['stage']) || 'scratch',
    urgency: (data.urgency as ProjectOrderRecord['urgency']) || 'standard',
    includeMaintenance: Boolean(data.includeMaintenance),
    estimate:
      (data.estimate as ProjectOrderRecord['estimate']) || {
        minUsd: 0,
        maxUsd: 0,
        minDays: 0,
        maxDays: 0,
        includedDeliverables: [],
        bundleDiscountApplied: false,
        monthlyRetainerUsd: 0,
      },
    clientName: String(data.clientName || ''),
    clientEmail: String(data.clientEmail || ''),
    contactHandle: String(data.contactHandle || ''),
    repoOrLiveUrl: String(data.repoOrLiveUrl || ''),
    projectBrief: String(data.projectBrief || ''),
  };
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [firestoreError, setFirestoreError] = useState('');
  const [cloudOrders, setCloudOrders] = useState<ProjectOrderRecord[]>([]);

  const isAdmin = Boolean(user?.emailVerified && user.email === ADMIN_EMAIL);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setFirestoreError('');
      if (!nextUser) {
        setCloudOrders([]);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authReady || !user) {
      setCloudOrders([]);
      return;
    }

    if (!user.emailVerified) {
      setCloudOrders([]);
      setAuthError('Verify your Google email address before syncing orders.');
      return;
    }

    const ordersQuery =
      user.email === ADMIN_EMAIL
        ? query(collection(db, 'orders'))
        : query(collection(db, 'orders'), where('ownerUid', '==', user.uid));

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        setFirestoreError('');
        const items = snapshot.docs
          .map((docSnap) =>
            mapDocToOrderRecord(
              docSnap.id,
              docSnap.data() as Record<string, unknown>
            )
          )
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        setCloudOrders(items);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'orders');
        } catch {
          setFirestoreError(
            'Unable to sync Firestore orders. Check permissions or sign in again.'
          );
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  const signIn = async () => {
    setAuthError('');
    setFirestoreError('');
    setIsSigningIn(true);
    try {
      return await signInWithGoogle();
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
      return null;
    } finally {
      setIsSigningIn(false);
    }
  };

  const signOutAction = async () => {
    setAuthError('');
    setFirestoreError('');
    setCloudOrders([]);
    await signOutUser();
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        isSigningIn,
        authError,
        firestoreError,
        cloudOrders,
        signIn,
        signOut: signOutAction,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  return useContext(FirebaseContext);
}
