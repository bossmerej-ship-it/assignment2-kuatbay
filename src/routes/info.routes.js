import { Router } from 'express';
import { getInfo } from '../controllers/info.controller.js';
import { methodNotAllowed } from '../middleware/methodNotAllowed.js';

const router = Router();

router.route('/').get(getInfo).all(methodNotAllowed('GET'));

export default router;
