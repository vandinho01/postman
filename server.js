const express = require('express');
const app = express();
const path = require('path');
const port = 3000;
const session = require('express-session');

app.use(session({secret:asjaksjaksjaksjaksjaks}))

// Configura o EJS como view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir arquivos estáticos (index.html, CSS, etc)
app.use(express.static(__dirname));
//js
app.use(express.static('public'));


// Rota principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota que renderiza o abrirmesa.ejs
app.get('/abrirmesa', (req, res) => {
    res.render('mesa/abrirmesa');
});

// Rota que renderiza o fecharmesa.ejs
app.get('/fecharmesa', (req, res) => {
    res.render('mesa/fecharmesa');
});

app.listen(port, () => {
    console.log('Server running on http://localhost:' + port);
});
