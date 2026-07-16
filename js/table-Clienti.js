import { db } from "./firebase-config.js";

import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    orderBy,
    where
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


function searchClient(event) {

    event.preventDefault();

    const ragioneSociale = document
        .getElementById("ragione_sociale")
        .value
        .trim();

    const pIVA = document
        .getElementById("p_iva")
        .value
        .trim();


    caricaTabella(ragioneSociale, pIVA);

}

async function caricaTabella(ragioneSociale = "", pIVA = "") {

    const spinner = document.getElementById('spinner');

    if (spinner) {
        spinner.classList.remove('d-none');
    }


    try {

        const clientiRef = collection(db, "clienti");


        // recupero tutti i clienti
        const snapshot = await getDocs(
            query(clientiRef, orderBy("Data", "desc"))
        );


        const data = [];


        snapshot.forEach((docSnap) => {

            const cliente = {
                Clienti_Id: docSnap.id,
                ...docSnap.data()
            };


            // filtro Ragione Sociale
            if (
                ragioneSociale &&
                !cliente.Ragione_Sociale
                    ?.toLowerCase()
                    .includes(ragioneSociale.toLowerCase())
            ) {
                return;
            }


            // filtro P.IVA
            if (
                pIVA &&
                cliente.P_Iva !== pIVA
            ) {
                return;
            }


            data.push(cliente);

        });


        createDynamicTable(data);


    } catch (err) {

        alert("Errore durante il caricamento dati.");
        console.error(err);


    } finally {

        if (spinner) {
            spinner.classList.add('d-none');
        }

    }
}


function resetForm() {
    
    document.getElementById("ragione_sociale").value = "";
    document.getElementById("p_iva").value = "";
}
// Crea cliente
function openCreateModal() {

    document.getElementById("create-ragione-sociale").value = '';
    document.getElementById("create-stato").value = '';
    document.getElementById("create-contratto").value = '';
    document.getElementById("create-tipologia").value = '';
    document.getElementById("create-p-iva").value = '';
    document.getElementById("create-citta").value = '';
    document.getElementById("create-indirizzo").value = '';
    document.getElementById("create-telefono").value = '';
    document.getElementById("create-contatto").value = '';
    document.getElementById("create-mail").value = '';
    document.getElementById("create-data").value = '';


    const createModal = new bootstrap.Modal(
        document.getElementById("createModal")
    );

    createModal.show();

}
// Crea cliente
async function createRow(event) {

    event.preventDefault();


    const Ragione_Sociale = document.getElementById("create-ragione-sociale").value.trim();
    const Stato = document.getElementById("create-stato").value;
    const Contratto = document.getElementById("create-contratto").value;
    const Tipologia = document.getElementById("create-tipologia").value;
    const P_Iva = document.getElementById("create-p-iva").value.trim();
    const Citta = document.getElementById("create-citta").value.trim();
    const Indirizzo = document.getElementById("create-indirizzo").value.trim();
    const Telefono = document.getElementById("create-telefono").value.trim();
    const Contatto = document.getElementById("create-contatto").value.trim();
    const Mail = document.getElementById("create-mail").value.trim();
    const Data = document.getElementById("create-data").value;


    const cliente = {
        Ragione_Sociale,
        Stato,
        Contratto,
        Tipologia,
        P_Iva,
        Citta,
        Indirizzo,
        Telefono,
        Contatto,
        Mail,
        Data
    };


    try {

        await addDoc(
            collection(db, "clienti"),
            cliente
        );


        alert("Nuovo cliente aggiunto con successo!");


        bootstrap.Modal
            .getInstance(
                document.getElementById("createModal")
            )
            .hide();


        caricaTabella("", "");


    } catch (error) {

        console.error("Errore Firestore:", error);

        alert("Errore durante l'aggiunta del cliente.");

    }

}
// Aggiorna cliente
 function openUpdateModal(rowData) {

    document.getElementById("update-clienti-Id").value = rowData.Clienti_Id;
    document.getElementById("update-ragione-sociale").value = rowData.Ragione_Sociale;
    document.getElementById("update-stato").value = rowData.Stato;
    document.getElementById("update-contratto").value = rowData.Contratto;
    document.getElementById("update-tipologia").value = rowData.Tipologia;
    document.getElementById("update-p-iva").value = rowData.P_Iva;
    document.getElementById("update-citta").value = rowData.Citta;
    document.getElementById("update-indirizzo").value = rowData.Indirizzo;
    document.getElementById("update-telefono").value = rowData.Telefono;
    document.getElementById("update-contatto").value = rowData.Contatto;
    document.getElementById("update-mail").value = rowData.Mail;
    document.getElementById("update-data").value = rowData.Data;

    const updateModal = new bootstrap.Modal(document.getElementById("updateModal"));
    updateModal.show();
}

async function updateRow(event) {

    event.preventDefault();


    const Clienti_Id = sanitize(
        document.getElementById("update-clienti-Id").value
    );


    const datiCliente = {

        Ragione_Sociale: sanitize(
            document.getElementById("update-ragione-sociale").value
        ),

        Stato: sanitize(
            document.getElementById("update-stato").value
        ),

        Contratto: sanitize(
            document.getElementById("update-contratto").value
        ),

        Tipologia: sanitize(
            document.getElementById("update-tipologia").value
        ),

        P_Iva: sanitize(
            document.getElementById("update-p-iva").value
        ),

        Citta: sanitize(
            document.getElementById("update-citta").value
        ),

        Indirizzo: sanitize(
            document.getElementById("update-indirizzo").value
        ),

        Telefono: sanitize(
            document.getElementById("update-telefono").value
        ),

        Contatto: sanitize(
            document.getElementById("update-contatto").value
        ),

        Mail: sanitize(
            document.getElementById("update-mail").value
        ),

        Data: sanitize(
            document.getElementById("update-data").value
        )

    };


    try {


        const clienteRef = doc(
            db,
            "clienti",
            Clienti_Id
        );


        await updateDoc(
            clienteRef,
            datiCliente
        );


        alert("Cliente aggiornato con successo!");


        bootstrap.Modal
            .getInstance(
                document.getElementById("updateModal")
            )
            .hide();


        caricaTabella("", "");



    } catch (err) {

        console.error("Errore aggiornamento Firestore:", err);

        alert("Errore durante l'aggiornamento.");

    }

}

//Copia cliente

// Apri modal per copiare cliente
async function openCopyModal(rowData) {
    // Precompila campi nel modal di creazione (senza ID)
    document.getElementById("create-ragione-sociale").value = rowData.Ragione_Sociale;
    document.getElementById("create-stato").value = rowData.Stato;
    document.getElementById("create-contratto").value = rowData.Contratto;
    document.getElementById("create-tipologia").value = rowData.Tipologia;
    document.getElementById("create-p-iva").value = rowData.P_Iva;
    document.getElementById("create-citta").value = rowData.Citta;
    document.getElementById("create-indirizzo").value = rowData.Indirizzo;
    document.getElementById("create-telefono").value = rowData.Telefono;
    document.getElementById("create-contatto").value = rowData.Contatto;
    document.getElementById("create-mail").value = rowData.Mail;
    document.getElementById("create-data").value = rowData.Data;

    // Mostra il modal di creazione
    const createModal = new bootstrap.Modal(document.getElementById("createModal"));
    createModal.show();
}


// Elimina cliente
async function deleteRow(id) {

    if (!confirm("Sei sicuro di voler eliminare questo cliente?")) return;


    try {

        // riferimento al documento Firestore
        const clienteRef = doc(db, "clienti", id);


        // elimina documento
        await deleteDoc(clienteRef);


        alert("Cliente eliminato.");


        // ricarica tabella
        caricaTabella('', '');


    } catch (error) {

        console.error(error);
        alert("Errore durante eliminazione.");

    }
}


function createDynamicTable(data) {

    const tbody = document.getElementById("tabella-body");
    tbody.innerHTML = "";


    data.forEach(item => {


        const rowData = JSON.stringify(item)
            .replace(/"/g, '&quot;');


        // Riga cliente
        let tr = document.createElement("tr");


        tr.innerHTML = `

            <td>${item.Ragione_Sociale || ''}</td>

            <td>${item.Stato || ''}</td>

            <td>${item.Contratto || ''}</td>

            <td>${item.Tipologia || ''}</td>

            <td>${item.P_Iva || ''}</td>

            <td>${item.Citta || ''}</td>

            <td>${item.Data || ''}</td>


            <td class="text-end">


                <button 
                    class="btn btn-info btn-sm"

                    onclick="loadEventi('${item.Clienti_Id}')"

                    data-bs-toggle="collapse"

                    data-bs-target="#details-${item.Clienti_Id}"

                    title="Visualizza note">

                    <i class="fas fa-sticky-note"></i>

                </button>



                <button 
                    class="btn btn-warning btn-sm"

                    data-bs-toggle="tooltip"

                    title="Modifica cliente"

                    onclick="openUpdateModal(${rowData})">

                    <i class="fas fa-edit"></i>

                </button>



                <button 
                    class="btn btn-primary btn-sm"

                    data-bs-toggle="tooltip"

                    title="Copia cliente"

                    onclick="openCopyModal(${rowData})">

                    <i class="fas fa-copy"></i>

                </button>



                <button 
                    class="btn btn-danger btn-sm"

                    data-bs-toggle="tooltip"

                    title="Elimina cliente"

                    onclick="deleteRow('${item.Clienti_Id}')">

                    <i class="fas fa-trash-alt"></i>

                </button>


            </td>

        `;



        // Riga espansione eventi

        let details = document.createElement("tr");


        details.innerHTML = `

            <td colspan="8" class="p-0 border-0">


                <div class="collapse" id="details-${item.Clienti_Id}">


                    <div class="card card-body">


                        <div 
                        id="eventi-container-${item.Clienti_Id}" 
                        class="mt-2">


                            <div class="text-center text-muted py-2">

                                Clicca "Note" per caricare gli eventi.

                            </div>


                        </div>


                    </div>


                </div>


            </td>

        `;



        tbody.appendChild(tr);

        tbody.appendChild(details);


    });

}


async function loadEventi(Clienti_Id) {

    const container = document.getElementById(`eventi-container-${Clienti_Id}`);

    container.innerHTML =
        `<div class="text-center py-2">Caricamento eventi...</div>`;


    try {

        // riferimento alla sotto-collection EVENTI del cliente
        const eventiRef = collection(
            db,
            "clienti",
            Clienti_Id,
            "eventi"
        );


        const q = query(
            eventiRef,
            orderBy("Data", "desc")
        );


        const snapshot = await getDocs(q);


        let eventiRows = "";


        if (!snapshot.empty) {


            snapshot.forEach((docSnap)=>{


                const ev = {

                    Eventi_Id: docSnap.id,
                    Clienti_Id: Clienti_Id,
                    ...docSnap.data()

                };


                const evData =
                    JSON.stringify(ev)
                    .replace(/"/g, '&quot;');


                eventiRows += `

                <tr>

                    <td>${ev.Note || ''}</td>

                    <td>${ev.Data || ''}</td>


                    <td class="text-end">

                        <button 
                        class="btn btn-warning btn-sm"
                        data-bs-toggle="tooltip"
                        title="Modifica nota"
                        onclick="openUpdateEventoModal(${evData})">

                            <i class="fas fa-edit"></i>

                        </button>



                        <button 
                        class="btn btn-danger btn-sm"
                        data-bs-toggle="tooltip"
                        title="Elimina nota"
                        onclick="deleteEvento('${ev.Eventi_Id}','${Clienti_Id}')">

                            <i class="fas fa-trash-alt"></i>

                        </button>


                    </td>

                </tr>

                `;

            });



        } else {


            eventiRows = `

            <tr>

                <td colspan="3" class="text-center text-muted">

                    Nessuna nota disponibile

                </td>

            </tr>

            `;

        }



        container.innerHTML = `

        <div class="d-flex justify-content-between align-items-center mb-2">

            <strong>Note:</strong>


            <button 
            class="btn btn-primary btn-sm"
            data-bs-toggle="tooltip"
            title="Nuova nota"
            onclick="openAddEventoModal('${Clienti_Id}')">

                <i class="fas fa-plus"></i>

            </button>

        </div>


        <table class="table table-bordered mt-2">


            <thead class="table-secondary">

                <tr>

                    <th>Note</th>

                    <th>Data</th>

                    <th class="text-end">
                        Azioni
                    </th>

                </tr>

            </thead>


            <tbody>

                ${eventiRows}

            </tbody>


        </table>

        `;



    } catch(err) {


        console.error(err);


        container.innerHTML =
        `<div class="text-center text-danger py-2">
            Errore nel caricamento eventi.
        </div>`;

    }

}

// Crea evento
function openAddEventoModal(Clienti_Id) {

    // salvo l'id documento Firestore del cliente
    document.getElementById("create-evento-clienti-id").value = Clienti_Id;


    // pulisco i campi
    document.getElementById("create-evento-note").value = '';

    document.getElementById("create-evento-data").value = '';


    const modal = new bootstrap.Modal(
        document.getElementById("createEventoModal")
    );

    modal.show();

}

async function createEvento(event) {

    event.preventDefault();


    const Clienti_Id = sanitize(
        document.getElementById("create-evento-clienti-id").value
    );


    const Note = sanitize(
        document.getElementById("create-evento-note").value
    );


    const Data = sanitize(
        document.getElementById("create-evento-data").value
    );


    try {


        // riferimento alla subcollection EVENTI del cliente
        const eventiRef = collection(
            db,
            "clienti",
            Clienti_Id,
            "eventi"
        );


        // crea nuovo evento
        await addDoc(eventiRef, {

            Note: Note,

            Data: Data

        });



        alert("Evento aggiunto con successo!");


        bootstrap.Modal
        .getInstance(
            document.getElementById("createEventoModal")
        )
        .hide();



        // ricarica gli eventi del cliente
        loadEventi(Clienti_Id);



    } catch(err) {


        console.error(err);

        alert("Errore durante l'aggiunta dell'evento.");

    }

}


// Modifica evento
function openUpdateEventoModal(evento) {

    document.getElementById("update-evento-id").value = evento.Eventi_Id;

    document.getElementById("update-evento-clienti-id").value = evento.Clienti_Id;

    document.getElementById("update-evento-note").value = evento.Note;


    if (evento.Data?.toDate) {

        document.getElementById("update-evento-data").value =
            evento.Data.toDate().toISOString().split("T")[0];

    } else {

        document.getElementById("update-evento-data").value =
            evento.Data || "";

    }


    const modal = new bootstrap.Modal(
        document.getElementById("updateEventoModal")
    );

    modal.show();
}



async function updateEvento(event) {

    event.preventDefault();

    const Eventi_Id = sanitize(
        document.getElementById("update-evento-id").value
    );

    const Clienti_Id = sanitize(
        document.getElementById("update-evento-clienti-id").value
    );

    const Note = sanitize(
        document.getElementById("update-evento-note").value
    );

    const Data = sanitize(
        document.getElementById("update-evento-data").value
    );


    try {

        const eventoRef = doc(
            db,
            "clienti",
            Clienti_Id,
            "eventi",
            Eventi_Id
        );


        await updateDoc(eventoRef, {
            Note: Note,
            Data: Data
        });


        alert("Evento aggiornato con successo!");


        bootstrap.Modal
            .getInstance(
                document.getElementById("updateEventoModal")
            )
            .hide();


        loadEventi(Clienti_Id);


    } catch (err) {

        console.error(err);
        alert("Errore durante l'aggiornamento dell'evento.");

    }
}



// Elimina evento

async function deleteEvento(Eventi_Id, Clienti_Id) {

    if (!confirm("Sei sicuro di voler eliminare questo evento?")) return;

    try {

        const eventoRef = doc(db, "clienti", Clienti_Id, "eventi", Eventi_Id);

        await deleteDoc(eventoRef);


        alert("Evento eliminato con successo.");

        loadEventi(Clienti_Id); // ricarica la sotto-tabella


    } catch (err) {

        console.error(err);
        alert("Errore eliminazione evento.");

    }
}



function filtraTabella() {
    const filtroRagioneSociale = document.getElementById("filtro-ragione-sociale").value.toLowerCase();
    const filtroStato = document.getElementById("filtro-stato").value.toLowerCase();
    const filtroContratto = document.getElementById("filtro-contratto").value.toLowerCase();
    const filtroTipologia = document.getElementById("filtro-tipologia").value.toLowerCase();
    const filtroCitta = document.getElementById("filtro-citta").value.toLowerCase();

    const righe = document.querySelectorAll("#tabella-body tr");

    for (let i = 0; i < righe.length; i += 2) { // se hai righe alternate
        const riga = righe[i];

        const ragioneSociale = riga.children[0].textContent.toLowerCase();
        const stato = riga.children[1].textContent.toLowerCase();
        const contratto = riga.children[2].textContent.toLowerCase();
        const tipologia = riga.children[3].textContent.toLowerCase();
        const citta = riga.children[5].textContent.toLowerCase();


        // Controlla se ogni filtro è contenuto nella rispettiva colonna
        const visibile = ragioneSociale.startsWith(filtroRagioneSociale) &&
            stato.startsWith(filtroStato) &&
            contratto.startsWith(filtroContratto) &&
            tipologia.startsWith(filtroTipologia) &&
            citta.startsWith(filtroCitta);

        riga.style.display = visibile ? "" : "none";

        // Se hai righe alternate
        if (righe[i + 1]) {
            righe[i + 1].style.display = visibile ? "" : "none";
        }
    }
}

// Funzione reset filtri
function resetFiltri() {
    document.getElementById("filtro-ragione-sociale").value = "";
    document.getElementById("filtro-stato").value = "";
    document.getElementById("filtro-contratto").value = "";
    document.getElementById("filtro-tipologia").value = "";
    document.getElementById("filtro-citta").value = "";
    filtraTabella(); // Ripristina tutte le righe
}


caricaTabella( '', '');



function sanitize(str) {
    return (str ?? "")
        .toString()
        .replace(/^"+|"+$/g, "")    // rimuove doppi apici all'inizio o alla fine
        .trim();                     // rimuove spazi
}

// Rende disponibili le funzioni ai pulsanti HTML (onclick)
window.searchClient = searchClient;
window.resetForm = resetForm;

window.openCreateModal = openCreateModal;
window.createRow = createRow;

window.openUpdateModal = openUpdateModal;
window.updateRow = updateRow;

window.openCopyModal = openCopyModal;
window.deleteRow = deleteRow;

window.loadEventi = loadEventi;

window.openAddEventoModal = openAddEventoModal;
window.createEvento = createEvento;

window.openUpdateEventoModal = openUpdateEventoModal;
window.updateEvento = updateEvento;

window.deleteEvento = deleteEvento;

window.filtraTabella = filtraTabella;
window.resetFiltri = resetFiltri;