import { Persona } from '../models/Persona.js';
import { addPersona, getPersona, getPersonas, removePersona, updatePersona } from '../database/basededatos.js';


//Este controlador es necesario para la API Rest clásica.
const controlador = {
    funGet: (req, res) => {
        try {
            res.status(200).json({ msg: 'Gestión del vector', valores: getPersonas() });
        } catch (error) {
            res.status(500).json({ msg: 'Error al obtener personas', error: error.message });
        }
    },

    funGetUnParametro: (req, res) => {
        try {
            let id = parseInt(req.params.id, 10);
            res.status(200).json({ id, persona: getPersona(id) });
        } catch (error) {
            res.status(404).json({ msg: error.message });
        }
    },

    funPost: (req, res) => {
        try {
            let nuevaPersona = new Persona(req.body.id, req.body.nombre, req.body.edad);
            addPersona(nuevaPersona);
            res.status(201).json({ msg: 'Elemento insertado', valores: getPersonas() });
        } catch (error) {
            res.status(500).json({ msg: 'Error al insertar persona', error: error.message });
        }
    },

    funDelete: (req, res) => {
        try {
            let id = parseInt(req.params.id, 10);
            removePersona(id);
            res.status(202).json({ msg: 'Elemento borrado', valores: getPersonas() });
        } catch (error) {
            res.status(404).json({ msg: error.message });
        }
    },

    funPut: (req, res) => {
        try {
            let id = parseInt(req.params.id, 10);
            let nuevaPersona = new Persona(req.body.id, req.body.nombre, req.body.edad);
            updatePersona(id, nuevaPersona);
            res.status(202).json({ msg: 'Elemento modificado', valores: getPersonas() });
        } catch (error) {
            res.status(404).json({ msg: error.message });
        }
    }
};

export default controlador;
