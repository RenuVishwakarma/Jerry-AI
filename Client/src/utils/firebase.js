import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "echo-ai-77181.firebaseapp.com",
  projectId: "echo-ai-77181",
  storageBucket: "echo-ai-77181.firebasestorage.app",
  messagingSenderId: "343424348826",
  appId: "1:343424348826:web:8df9269178cceefe85a523"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}

