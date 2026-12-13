
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC6Ywd2GpnS6a6nYXkFH5MXBGPccYWaEvI",
  authDomain: "cinelog-c0f63.firebaseapp.com",
  projectId: "cinelog-c0f63",
  storageBucket: "cinelog-c0f63.firebasestorage.app",
  messagingSenderId: "979351584770",
  appId: "1:979351584770:web:fffecd5f2bd9f7dd00671b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
