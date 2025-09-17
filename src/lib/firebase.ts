import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'studio-3528079002-34d27',
  appId: '1:580443719536:web:3edb39406e93e3f450f1b5',
  storageBucket: 'studio-3528079002-34d27.firebasestorage.app',
  apiKey: 'AIzaSyDBNagQOhhBSxgiNyu2_i-8cp2ex5B9Gp8',
  authDomain: 'studio-3528079002-34d27.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '580443719536',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
