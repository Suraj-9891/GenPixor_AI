// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import {getAuth, GoogleAuthProvider} from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "genwebai-7fa77.firebaseapp.com",
  projectId: "genwebai-7fa77",
  storageBucket: "genwebai-7fa77.firebasestorage.app",
  messagingSenderId: "426216487478",
  appId: "1:426216487478:web:0a1aecfa89631811ca7697"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)

const provider=new GoogleAuthProvider()

export {auth, provider}