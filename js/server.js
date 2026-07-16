const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Abilitazione CORS per le richieste dal frontend Angular
app.use(cors());
app.use(express.json()); // Per il parsing del corpo della richiesta
app.use(bodyParser.json({ limit: '50mb' })); // Imposta il limite della dimensione del corpo su 50mb
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));


// Endpoint per ottenere il contenuto di un file
app.get('/api/Program', (req, res) => {

    const filePath = req.query.filepath;

    // Leggere il file
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'File non trovato o errore nella lettura' });
        }
        res.json({ content: data });
    });
});

// Endpoint per salvare il contenuto modificato di un file
app.post('/api/SaveProgram', (req, res) => {
    const filePath = req.query.filenamePath;
    const fileContent = req.body.content;



    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Mese con 2 cifre
    const day = String(date.getDate()).padStart(2, '0'); // Giorno con 2 cifre
    const hours = String(date.getHours()).padStart(2, '0'); // Ore con 2 cifre
    const minutes = String(date.getMinutes()).padStart(2, '0'); // Minuti con 2 cifre
    const seconds = String(date.getSeconds()).padStart(2, '0'); // Secondi con 2 cifre

    const newFolderPath = filePath + "_" + year + month + day + hours + minutes + seconds

    console.log('filePath: ' + filePath);
    console.log('newFolderPath: ' + newFolderPath);


    fs.rename(filePath, newFolderPath, (err) => {
        if (err) {
            return res.status(500).send('Errore nel rinominare la cartella: ' + err.message);
        } else {
            // Scrivere il file
            fs.writeFile(filePath, fileContent, 'utf8', (err) => {
                if (err) {
                    return res.status(500).json({ error: 'Errore durante il salvataggio del file' });
                }
                res.json({ message: 'File salvato con successo' });
            });
        }

    });


});


app.get('/api/folders', (req, res) => {
    const folderPath = req.query.path || ''; // Ottieni il percorso come parametro query

    console.log(folderPath)

    if (!folderPath) {
        return res.status(400).send('Path parameter is required');
    }

    // Verifica se il percorso esiste e se è una directory
    fs.readdir(folderPath, { withFileTypes: true }, (err, files) => {
        if (err) {
            return res.status(500).send('Error reading directory');
        }

        // Filtra solo le cartelle
        const folders = files.filter(file => file.isDirectory()).map(file => file.name);
        res.json(folders); // Restituisci le cartelle in formato JSON
    });
});




app.listen(PORT, () => {
    console.log(`Server in ascolto sulla porta ${PORT}`);
});
