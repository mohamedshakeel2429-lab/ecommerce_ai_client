import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBhWCtGhYeN7WvhgEF4jKPBOToHxCtRU5Y",
  authDomain: "ecommerce-301e1.firebaseapp.com",
  projectId: "ecommerce-301e1",
  storageBucket: "ecommerce-301e1.firebasestorage.app",
  messagingSenderId: "227172249895",
  appId: "1:227172249895:web:1e0b5cf0c360dcc00ab902"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
