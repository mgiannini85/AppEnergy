
function loadContent(section) {

    const container = document.getElementById("main-content");

    stopAllIntervals();

    fetch(`${section}.html`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Errore caricamento pagina");
            }

            return response.text();

        })
        .then(data => {

            container.innerHTML = data;

            switch (section) {

                case "clienti":
                    loadScript("js/table-Clienti.js");
                    break;

                case "report":
                    loadScript("js/report.js");
                    break;

                // aggiungi qui altre sezioni se serviranno
            }

        })
        .catch(err => {

            console.error(err);

            container.innerHTML =
                "<p>Errore nel caricamento della pagina.</p>";

        });

}



function loadScript(scriptSrc) {

    // elimina l'eventuale script precedente
    const oldScript = document.querySelector(`script[data-script="${scriptSrc}"]`);

    if (oldScript) {
        oldScript.remove();
    }

    const script = document.createElement("script");

    script.src = scriptSrc;
    script.type = "module";
    script.dataset.script = scriptSrc;

    script.onload = () => {
        console.log(`${scriptSrc} caricato con successo!`);
    };

    script.onerror = () => {
        console.error(`Errore nel caricamento di ${scriptSrc}`);
    };

    document.body.appendChild(script);

}