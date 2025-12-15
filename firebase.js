import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, getDocs, getDoc, addDoc, collection, doc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export const firebaseConfig = {
      apiKey: "AIzaSyCyk84DAxEU146zRampCP-wtzjQodTfCpk",
      authDomain: "lopes-corretor-2160b.firebaseapp.com",
      projectId: "lopes-corretor-2160b",
      storageBucket: "lopes-corretor-2160b.firebasestorage.app",
      messagingSenderId: "1024463686580",
      appId: "1:1024463686580:web:9a4a34d18c91186fa6c0e1",
      measurementId: "G-WK8BN8JBMB"
    };


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { getDocs, getDoc, addDoc, collection, doc };
