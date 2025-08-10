
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBgaQYS958jU11GUUhgsp2d8P7Zz37cfmE",
  authDomain: "dryaf-e1556.firebaseapp.com",
  projectId: "dryaf-e1556",
  storageBucket: "dryaf-e1556.firebasestorage.app",
  messagingSenderId: "91377549672",
  appId: "1:91377549672:web:ef31015f4dd9b7d2e496dd",
  measurementId: "G-00DER2Q7E8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const provider = new GoogleAuthProvider();
const auth = getAuth(app)


export {auth, provider}