// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
   authDomain: "foodies-food-app-614bc.firebaseapp.com",
   projectId: "foodies-food-app-614bc",
   storageBucket: "foodies-food-app-614bc.firebasestorage.app",
   messagingSenderId: "264897191243",
   appId: "1:264897191243:web:edbb6450e6dafc223b1cce"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export { app, auth };