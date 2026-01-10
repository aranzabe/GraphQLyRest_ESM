import { Router } from 'express';
import controlador from '../controllers/controlador.js'
export const router = Router();
import {enLimite, ejemploParaRutas} from "../middlewares/middleware.js";


router.get('/', controlador.funGet);
router.get('/:id',  controlador.funGetUnParametro);
router.post('/', controlador.funPost);
router.delete('/:id', enLimite, controlador.funDelete);
router.put('/:id',  enLimite, controlador.funPut);

