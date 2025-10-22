module.exports = function(app) {
    app.get('/abrirmesa', (req, res) => {
        res.render("mesa/abrirmesa"); // Renderiza a view 'abrirmesa.ejs'
    });
};
