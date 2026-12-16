// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD6o6gzBmnp-EaiVvsli9-XAQNsiN_iCtw",
  authDomain: "cogencytech-website.firebaseapp.com",
  projectId: "cogencytech-website",
  storageBucket: "cogencytech-website.firebasestorage.app",
  messagingSenderId: "787519144401",
  appId: "1:787519144401:web:0ff89b16945c8a358060f0",
  measurementId: "G-T5HJTZ31SJ"
};

// Initialize Firebase
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const db = getFirestore(app);

export default app;