import { Router } from 'express';

const router = Router();

import NewData  from '../controllers/insertController.js';


router.post('/' , NewData);


export default  router;


 