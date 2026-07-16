import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";


import { getAuth } 
from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";


import { getFirestore } 
from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


const firebaseConfig = {

  apiKey: "AIzaSyDvWGR-rJOyLuok5LFE6pDI0kEmyzPjwr0",
  authDomain: "appenergy-debc2.firebaseapp.com",
  projectId: "appenergy-debc2",
  storageBucket: "appenergy-debc2.firebasestorage.app",
  messagingSenderId: "926034885024",
  appId: "1:926034885024:web:4c1f2cf767c07a33f30cc5"

};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);


export const db = getFirestore(app);
