
console.log("USER.JS CARICATO");
import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }


    const userRef = doc(db, "utenti", user.uid);

    const userSnap = await getDoc(userRef);


    if (userSnap.exists()) {

        const dati = userSnap.data();

        console.log("Utente:", dati.Username);
        console.log("Livello:", dati.Livello);

        document.getElementById("footer-user").innerHTML = dati.Username;

        document.getElementById("footer-level").innerHTML = dati.Livello;

        // salvo temporaneamente il livello
        sessionStorage.setItem(
            "livello",
            dati.Livello
        );

        if (
            [
                'developer',
                'administrator',
                'amministratore',
                'user'
            ]
                .includes(dati.Livello.toLowerCase())
        ) {

            document.getElementById("menu-clienti")
                .style.display = "block";

        }


    } else {

        alert("Utente non configurato");
        window.location.href = "login.html";

    }

});