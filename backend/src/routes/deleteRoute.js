import { Router } from 'express';

const router = Router();

import CuttingData from '../controllers/deleteController.js';

console.log('Delete Function is working');

router.delete('/' , CuttingData);

export default router;
