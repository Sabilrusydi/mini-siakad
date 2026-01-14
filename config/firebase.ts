import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBThyJ19QjXg6E9T_Audq7MMzjnAF8gU04",
  authDomain: "mini-siakad-2961e.firebaseapp.com",
  projectId: "mini-siakad-2961e",
  storageBucket: "mini-siakad-2961e.firebasestorage.app",
  messagingSenderId: "720658050316",
  appId: "1:720658050316:web:f63c43973c84979c25ed29",
  measurementId: "G-XT07N72K6M"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
