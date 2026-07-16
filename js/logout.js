import { auth } from "./firebase-config.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";


document
.getElementById("logoutForm")
.addEventListener("click", async ()=>{


    try {

        await signOut(auth);

        console.log("Logout eseguito");

        window.location.href="index.html";


    } catch(error){

        console.error(
            "Errore logout:",
            error
        );

    }


});