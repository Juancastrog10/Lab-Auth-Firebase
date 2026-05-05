import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCQcUNntEpjX8xwXO-9RqkBj2Dt9SsBGWg",
  authDomain: "fir-auth-app-8d4f1.firebaseapp.com",
  projectId: "fir-auth-app-8d4f1",
  storageBucket: "fir-auth-app-8d4f1.firebasestorage.app",
  messagingSenderId: "814825122807",
  appId: "1:814825122807:web:1449143d1e6b6f4e5b9cf2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
