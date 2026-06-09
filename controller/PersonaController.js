import {Persona} from '../model/PersonaModel.js';

export const getAllPersons = async (req, res) => {
    try {
        const personas = await Persona.findAll();
        return res.json(personas);
    } catch (error) {
        return res.status(500).json({ error: 'Error al obtener las personas' });
    }

}
   