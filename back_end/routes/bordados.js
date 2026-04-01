const express = require('express');
const Bordado = require('../models/Bordado');

const router = express.Router();


router.get('/', async(req, res) => {
    const query = req.query.q || '';
    try{
        const results = await Bordado.find({
            nombre: { $regex: query, $options: 'i' }

        });
        res.json(results);
    } catch(err) {
        res.status(500).json({ error: 'Error al buscar bordados'});
    }
});

module.exports = router;