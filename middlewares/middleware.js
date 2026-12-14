import { valores } from '../database/basededatos.js'

export const enLimite = (req, res, next) => {
    const indice = parseInt(req.params.id, 10);
    if (indice >= 0 && indice < valores.length) {
        next();
    } else {
        res.status(403).json({ 'msg': 'No puedes pasar..' });
    }
}

export const ejemploParaRutas = (req, res, next) => {
    if (1 == 1){
        next();
    } else {
        res.status(403).json({'msg' : 'No puedes pasar llama de Udhüm..'});
    }
}

