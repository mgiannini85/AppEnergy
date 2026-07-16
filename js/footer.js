function aggiornaDataOra() {
    const now = new Date();
    const opzioni = {
        weekday: 'long', year: 'numeric', month: 'long',
        day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
    };
    document.getElementById('data-ora').textContent = now.toLocaleString('it-IT', opzioni);
}

aggiornaDataOra(); // iniziale
setInterval(aggiornaDataOra, 1000); // aggiorna ogni secondo