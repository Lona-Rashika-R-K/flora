// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHn_UmheFqd_Par--YdIZl6GEx6fD6gYs",
  authDomain: "login-a16e9.firebaseapp.com",
  projectId: "login-a16e9",
  storageBucket: "login-a16e9.firebasestorage.app",
  messagingSenderId: "742710438910",
  appId: "1:742710438910:web:25657432e42bfb6b25eeaf",
  measurementId: "G-CEKB9C8C3C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);