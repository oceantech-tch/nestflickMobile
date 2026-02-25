import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIRESTORE_API_KEY!,
  authDomain: process.env.EXPO_PUBLIC_FIRESTORE_AUTH_DOMAIN!,
  projectId: process.env.EXPO_PUBLIC_FIRESTORE_PROJECT_ID!,
  storageBucket: process.env.EXPO_PUBLIC_FIRESTORE_STORAGE_BUCKET!,
  messagingSenderId: process.env.EXPO_PUBLIC_FIRESTORE_MESSAGING_SENDER_ID!,
  appId: process.env.EXPO_PUBLIC_FIRESTORE_APP_ID!
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);