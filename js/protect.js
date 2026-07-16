import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";


console.log("protect.js caricato");


onAuthStateChanged(auth, (user)=>{


    if(user){

        console.log(
            "Utente autenticato:",
            user.email
        );


    } else {


        console.log(
            "Utente non autenticato"
        );


        window.location.href = "login.html";


    }


});