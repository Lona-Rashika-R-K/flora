import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* PASTE YOUR REAL FIREBASE CONFIG HERE */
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

const welcomeScreen = document.getElementById("welcomeScreen");
const signupScreen = document.getElementById("signupScreen");
const loginScreen = document.getElementById("loginScreen");
const dashboardScreen = document.getElementById("dashboardScreen");

function showScreen(screen) {
  welcomeScreen.classList.remove("active");
  signupScreen.classList.remove("active");
  loginScreen.classList.remove("active");
  dashboardScreen.classList.remove("active");
  screen.classList.add("active");
}

/* PAGE BUTTONS */
document.getElementById("goSignup").onclick = () => showScreen(signupScreen);
document.getElementById("goLogin").onclick = () => showScreen(loginScreen);
document.getElementById("backFromSignup").onclick = () => showScreen(welcomeScreen);
document.getElementById("backFromLogin").onclick = () => showScreen(welcomeScreen);
document.getElementById("signupToLogin").onclick = () => showScreen(loginScreen);
document.getElementById("loginToSignup").onclick = () => showScreen(signupScreen);

/* SIGNUP */
document.getElementById("signupBtn").onclick = async () => {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const msg = document.getElementById("signupMsg");

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    await updateProfile(userCredential.user, {
      displayName: name
    });

    msg.innerText = "Signup successful ✅";
  } catch (error) {
    msg.innerText = error.message;
  }
};

/* LOGIN */
document.getElementById("loginBtn").onclick = async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginMsg");

  try {
    await signInWithEmailAndPassword(auth, email, password);
    msg.innerText = "Login successful ✅";
  } catch (error) {
    msg.innerText = error.message;
  }
};

/* GOOGLE LOGIN */
document.getElementById("googleBtn").onclick = async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    alert(error.message);
  }
};

/* FORGOT PASSWORD */
document.getElementById("forgotBtn").onclick = async () => {
  const email = document.getElementById("loginEmail").value;

  if (email === "") {
    alert("Enter email first");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Password reset email sent ✅");
  } catch (error) {
    alert(error.message);
  }
};

/* LOGOUT */
document.getElementById("logoutBtn").onclick = async () => {
  await signOut(auth);
};

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById("userEmail").innerText = user.email;
    showScreen(dashboardScreen);
  }
});