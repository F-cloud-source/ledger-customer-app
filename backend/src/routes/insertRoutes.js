import { Router } from 'express';

const router = Router();

import NewData  from '../controllers/insertController.js';

console.log('Route file loaded!');

router.post('/' , NewData);


export default  router;


 