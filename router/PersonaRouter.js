import { getAllPersons } from "../controller/PersonaController.js";
import {Router} from 'express';
const router = Router();

router.get('/personas', getAllPersons);
export default router;
