module.exports = function(app) {
    app.get('/fecharmesa', (req, res) => {
        res.render("mesa/fecharmesa"); // Renderiza a view 'abrirmesa.ejs'
    });
};
