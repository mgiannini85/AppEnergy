// Dati caricati: struttura { gruppo: { commento: string, parametri: { parametro: { valori: [] } } } }
let gruppoMap = {};
// Ordine dei gruppi per mantenere la sequenza
let gruppiOrdine = [];

// Contenitore accordion
const container = document.getElementById("accordionContainer");

// Input file per caricare CSV
// Al caricamento di un file, lo leggiamo e lo analizziamo
document.getElementById("fileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    const statusDiv = document.getElementById("fileStatus");

    // Reset stato visivo
    statusDiv.classList.add("d-none");
    statusDiv.classList.remove("alert-success", "alert-danger");

    if (!file) {
        // Nessun file selezionato
        statusDiv.textContent = "❌ Nessun file selezionato.";
        statusDiv.classList.remove("d-none");
        statusDiv.classList.add("alert", "alert-danger");
        return;
    }

    // Mostra dettagli file
    const now = new Date();
    const sizeKB = (file.size / 1024).toFixed(2);
    const modified = file.lastModifiedDate?.toLocaleString() || 'Data sconosciuta';

    statusDiv.innerHTML = `
        ✅ <strong>File caricato con successo</strong><br>
        📁 Nome: <strong>${file.name}</strong><br>
        📄 Tipo: ${file.type || 'sconosciuto'}<br>
        📏 Dimensione: ${sizeKB} KB<br>
        ✏️ Ultima modifica: ${modified}<br>
        🕒 Caricato il: ${now.toLocaleString()}
    `;
    statusDiv.classList.remove("d-none");
    statusDiv.classList.add("alert", "alert-success");

    // Mostra pulsante reset
    document.getElementById("resetBtn").classList.remove("d-none");

    // Legge il contenuto del file e aggiorna l’interfaccia
    const reader = new FileReader();
    reader.onload = (event) => {
        const text = event.target.result;
        parseCSV(text);
        renderAccordion();
    };
    reader.readAsText(file);
});




/**
 * Funzione per parsare il CSV con commenti di gruppo.
 * Le righe che iniziano con "-" sono trattate come commenti del gruppo successivo.
 */
function parseCSV(text) {
    gruppoMap = {};
    gruppiOrdine = [];
    let commentoTemp = "";

    const lines = text.split(/\r?\n/);
    for (const lineRaw of lines) {
        const line = lineRaw.trim();
        if (line === "") continue;

        if (line.startsWith("-")) {
            // Riga di commento, da assegnare al prossimo gruppo
            commentoTemp = line.substring(1).trim();
        } else {
            // Riga parametro;valore;
            const parts = line.split(";");
            if (parts.length < 2) continue;

            const parametro = parts[0].trim();
            const valore = parts[1].trim();

            const gruppo = parametro.includes("-") ? parametro.split("-")[0] : parametro;

            // Inizializza gruppo se non esiste
            if (!gruppoMap[gruppo]) {
                gruppoMap[gruppo] = { commento: commentoTemp, parametri: {} };
                gruppiOrdine.push(gruppo);
                commentoTemp = "";
            }

            // Inizializza parametro se non esiste
            if (!gruppoMap[gruppo].parametri[parametro]) {
                gruppoMap[gruppo].parametri[parametro] = { valori: [] };
            }

            gruppoMap[gruppo].parametri[parametro].valori.push(valore);
        }
    }
}

/**
 * Costruisce dinamicamente l'interfaccia HTML per i gruppi e i parametri
 * Include input per commento nel titolo dell'accordion
 */
function renderAccordion() {
    container.innerHTML = "";
    let gruppoIndex = 0;

    for (const gruppo of gruppiOrdine) {
        if (!gruppoMap[gruppo]) continue;
        const { commento, parametri } = gruppoMap[gruppo];

        const collapseId = `collapse-${gruppoIndex}`;
        const headingId = `heading-${gruppoIndex}`;

        const group = document.createElement("div");
        group.className = "accordion-item";
        group.dataset.gruppo = gruppo;

        group.innerHTML = `
            <h2 class="accordion-header" id="${headingId}">
              <button class="accordion-button collapsed d-flex flex-column align-items-start" type="button"
                      data-bs-toggle="collapse" data-bs-target="#${collapseId}"
                      aria-expanded="false" aria-controls="${collapseId}">
                <strong>${gruppo}</strong>
                <input type="text" class="form-control form-control-sm mt-1 w-100"
                       placeholder="Commento gruppo..."
                       value="${commento || ''}"
                       data-gruppo-commento="${gruppo}">
              </button>
            </h2>
            <div id="${collapseId}" class="accordion-collapse collapse" aria-labelledby="${headingId}" data-bs-parent="#accordionContainer">
              <div class="accordion-body" id="body-${gruppoIndex}"></div>
            </div>
        `;

        const body = group.querySelector(`#body-${gruppoIndex}`);

        // Aggiorna commento del gruppo
        setTimeout(() => {
            const inputCommento = group.querySelector(`[data-gruppo-commento="${gruppo}"]`);
            inputCommento.addEventListener("input", (e) => {
                gruppoMap[gruppo].commento = e.target.value;
            });
        }, 0);

        // Crea parametri del gruppo
        for (const parametro in parametri) {
            const obj = parametri[parametro];

            const div = document.createElement("div");
            div.className = "parametro-container";

            const title = document.createElement("h5");
            title.textContent = `${parametro} (${obj.valori.length} valori)`;
            div.appendChild(title);

            obj.valori.forEach((valore, idx) => {
                const inputGroup = document.createElement("div");
                inputGroup.className = "input-group mb-2";

                inputGroup.innerHTML = `
                    <input type="text" class="form-control" value="${valore}"
                           data-gruppo="${gruppo}" data-parametro="${parametro}" data-index="${idx}">
                    <button class="btn btn-danger" type="button">&times;</button>
                `;

                // Rimuove valore e aggiorna
                inputGroup.querySelector("button").onclick = () => {
                    obj.valori.splice(idx, 1);
                    if (obj.valori.length === 0) delete gruppoMap[gruppo].parametri[parametro];
                    if (Object.keys(gruppoMap[gruppo].parametri).length === 0) {
                        delete gruppoMap[gruppo];
                        gruppiOrdine = gruppiOrdine.filter(g => g !== gruppo);
                    }
                    renderAccordion();
                };

                // Aggiorna valore
                inputGroup.querySelector("input").addEventListener("input", (e) => {
                    const i = Number(e.target.dataset.index);
                    gruppoMap[gruppo].parametri[parametro].valori[i] = e.target.value;
                });

                div.appendChild(inputGroup);
            });

            body.appendChild(div);
        }

        container.appendChild(group);
        gruppoIndex++;
    }

    // Abilita drag & drop con Sortable.js
    Sortable.create(container, {
        animation: 150,
        handle: '.accordion-button',
        onEnd: () => {
            gruppiOrdine = Array.from(container.querySelectorAll(".accordion-item"))
                .map(el => el.dataset.gruppo);
        }
    });
}

// Aggiunta nuovo parametro e valore
// Controlla input, calcola gruppo, aggiorna struttura e ridisegna
const btnAdd = document.getElementById("aggiungiParametroBtn");
btnAdd.addEventListener("click", () => {
    const p = document.getElementById("nuovoParametro").value.trim();
    const v = document.getElementById("nuovoValore").value.trim();
    if (!p || !v) return alert("Inserisci parametro e valore validi");

    const g = p.includes("-") ? p.split("-")[0] : p;
    if (!gruppoMap[g]) {
        gruppoMap[g] = { commento: '', parametri: {} };
        gruppiOrdine.push(g);
    }
    if (!gruppoMap[g].parametri[p]) {
        gruppoMap[g].parametri[p] = { valori: [] };
    }
    gruppoMap[g].parametri[p].valori.push(v);

    document.getElementById("nuovoParametro").value = "";
    document.getElementById("nuovoValore").value = "";

    renderAccordion();
});

// Salvataggio CSV con commenti
// Costruisce stringa CSV da scaricare
const btnSave = document.getElementById("saveBtn");
btnSave.addEventListener("click", () => {
    const righe = [];
    for (const gruppo of gruppiOrdine) {
        const g = gruppoMap[gruppo];
        if (g.commento?.trim()) {
            const commento = g.commento.trim();
            const commentoLine = commento.endsWith(";;") ? `- ${commento}` : `- ${commento};;`;
            righe.push(commentoLine);
        }
        for (const parametro in g.parametri) {
            for (const valore of g.parametri[parametro].valori) {
                righe.push(`${parametro};${valore};`);
            }
        }
    }
    const csv = righe.join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Prog_modificato.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});


// Pulsante "Ricarica file"
const resetBtn = document.getElementById("resetBtn");
resetBtn.addEventListener("click", () => {
    // Resetta stato visuale
    document.getElementById("fileInput").value = "";
    document.getElementById("nuovoParametro").value = "";
    document.getElementById("nuovoValore").value = "";
    document.getElementById("fileStatus").classList.add("d-none");
    document.getElementById("fileStatus").innerHTML = "";
    resetBtn.classList.add("d-none");

    // Pulisce dati e interfaccia
    gruppoMap = {};
    gruppiOrdine = [];
    document.getElementById("accordionContainer").innerHTML = "";
});
