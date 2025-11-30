// ==============================
//  Firebase Setup
// ==============================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
    getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { 
    getFirestore, collection, addDoc, query, where, getDocs 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { 
    getStorage, ref, uploadBytes, getDownloadURL 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";


// ==================================
//  MASUKKAN KONFIGURASI FIREBASEMU DI SINI
// ==================================
const firebaseConfig = {
    apiKey: "ISI-DARI-FIREBASE",
    authDomain: "ISI-DARI-FIREBASE",
    projectId: "ISI-DARI-FIREBASE",
    storageBucket: "ISI-DARI-FIREBASE",
    messagingSenderId: "ISI-DARI-FIREBASE",
    appId: "ISI-DARI-FIREBASE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const db = getFirestore(app);
const storage = getStorage(app);


// ==============================
//  DOM ELEMENTS
// ==============================
const loginBtn = document.getElementById("loginBtn");
const loginSection = document.getElementById("loginSection");
const appSection = document.getElementById("appSection");
const studentName = document.getElementById("studentName");

const kategoriTitle = document.getElementById("kategoriTitle");
const uploadForm = document.getElementById("uploadForm");

const fileInput = document.getElementById("fileInput");
const linkInput = documen
