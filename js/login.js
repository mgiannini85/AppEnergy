import { auth } from "./firebase-config.js";

import {
signInWithEmailAndPassword
}
from 
"https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";


document
.getElementById("loginForm")
.addEventListener("submit", async function(e){


e.preventDefault();


const username =
document.getElementById("username").value;


const password =
document.getElementById("password").value;


const resultDiv =
document.getElementById("loginResult");


const loginBtn =
document.getElementById("loginBtn");


const spinner =
document.getElementById("spinner");


loginBtn.disabled = true;
spinner.classList.remove("d-none");


try {


await signInWithEmailAndPassword(
auth,
username,
password
);


resultDiv.innerHTML =
`
<div class="alert alert-success">
Accesso riuscito. Reindirizzamento...
</div>
`;


setTimeout(()=>{
window.location.href="home.html";
},800);


}

catch(error){


resultDiv.innerHTML =
`
<div class="alert alert-danger">
Credenziali non valide
</div>
`;


console.log(error.message);


}


loginBtn.disabled=false;
spinner.classList.add("d-none");


});